import { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef, ReactNode } from 'react';
import api from '@/lib/api';
import { getBaseURL } from '@/lib/serverConfig';
import { fetchSettings, getCachedSettings } from '@/lib/settings';
import { preloadEmpresaLogomarca } from '@/lib/empresaLogo';
import { formRouteMap, ACAO, FORM_GUIA_CADASTROS_PADRAO, ROTAS_CADASTROS_PADRAO, isFormularioCadastrosPadrao } from '@/lib/permissions';
import type { User, FormularioPermissao, Empresa } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isSuperadmin: boolean;
  permissoes: FormularioPermissao[];
  rotasPermitidas: string[];
  irrestrito: boolean;
  homeRoute: string;
  empresaNome: string;
  empresa: Empresa | null;
  refreshEmpresa: () => Promise<void>;
  isOpenLoja: boolean | null;
  setIsOpenLoja: (aberto: boolean) => void;
  login: (login: string, senha: string, pin?: string, empresa?: number | string) => Promise<void>;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
  temAcesso: (rota: string) => boolean;
  temPermissao: (rota: string, acao: string) => boolean;
  podeCadastrosPadrao: boolean;
  loading: boolean;
  pausarTimerInatividade: () => void;
  retomarTimerInatividade: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

function loadPermissions(): { permissoes: FormularioPermissao[]; irrestrito: boolean } {
  try {
    const raw = sessionStorage.getItem('permissoes');
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        permissoes: Array.isArray(parsed.permissoes) ? parsed.permissoes : [],
        irrestrito: parsed.irrestrito !== false,
      };
    }
  } catch {
    // fallback
  }
  return { permissoes: [], irrestrito: true };
}

async function fetchPermissions(): Promise<{ irrestrito: boolean; formularios: FormularioPermissao[]; isSuperadmin?: boolean }> {
  const res = await api.get('/auth/permissoes');
  return res.data as { irrestrito: boolean; formularios: FormularioPermissao[]; isSuperadmin?: boolean };
}

function extractEmpresa(data: unknown): Empresa | null {
  const info = (data as { empresa_info?: unknown }).empresa_info;
  if (info && typeof info === 'object' && 'razao_social' in info) {
    const emp = info as Empresa;
    const nome = emp.fantasia || emp.razao_social || '';
    if (nome) sessionStorage.setItem('empresaNome', nome);
    return emp;
  }
  return null;
}

async function fetchEmpresaData(empresaId: number): Promise<Empresa | null> {
  try {
    const res = await api.get('/auth/empresas');
    const empresas = res.data as Empresa[];
    const empresa = empresas.find(e => e.id === empresaId || e.codigo === empresaId) ?? null;
    if (empresa) {
      const nome = empresa.fantasia || empresa.razao_social || '';
      sessionStorage.setItem('empresaNome', nome);
    }
    return empresa;
  } catch {
    return null;
  }
}

const ERP_COMPAT_ROUTES: Record<string, string> = {
  Clientes: '/erp/clientes',
  Fornecedores: '/erp/fornecedores',
};

function buildRotasPermitidas(permissoes: FormularioPermissao[], irrestrito: boolean): string[] {
  if (irrestrito) return [];
  const rotas = new Set<string>();
  let guiaPadrao = false;
  let temPadrao = false;
  for (const form of permissoes) {
    if (formRouteMap[form.nome]) {
      rotas.add(formRouteMap[form.nome]);
    }
    if (ERP_COMPAT_ROUTES[form.nome]) {
      rotas.add(ERP_COMPAT_ROUTES[form.nome]);
    }
    if (form.nome === FORM_GUIA_CADASTROS_PADRAO) {
      guiaPadrao = true;
    }
    if (form.nome === FORM_GUIA_CADASTROS_PADRAO || isFormularioCadastrosPadrao(form.nome)) {
      temPadrao = true;
    }
  }
  if (temPadrao) {
    rotas.add('/settings');
  }
  if (guiaPadrao) {
    for (const rota of ROTAS_CADASTROS_PADRAO) rotas.add(rota);
  }
  return Array.from(rotas);
}

function determineHomeRoute(rotasPermitidas: string[], irrestrito: boolean): string {
  if (irrestrito) return '/dashboard';
  if (rotasPermitidas.includes('/dashboard')) return '/dashboard';
  return rotasPermitidas[0] || '/dashboard';
}

const REDIRECT_KEY = 'redirectAfterLogin';
const INACTIVITY_EVENTS = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart', 'click'];

function saveRedirectPath(path?: string) {
  if (path && path !== '/login') {
    localStorage.setItem(REDIRECT_KEY, path);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isSuperadmin, setIsSuperadmin] = useState<boolean>(() => {
    try {
      const raw = sessionStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw) as User;
        return parsed.is_superadmin === true;
      }
    } catch {}
    return false;
  });
  const [permissoes, setPermissoes] = useState<FormularioPermissao[]>(() => loadPermissions().permissoes);
  const [irrestrito, setIrrestrito] = useState<boolean>(() => loadPermissions().irrestrito);
  const [empresa, setEmpresa] = useState<Empresa | null>(null);
  const [empresaNome, setEmpresaNome] = useState<string>(() => sessionStorage.getItem('empresaNome') || '');
  const [isOpenLoja, setIsOpenLojaState] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  const sessionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activityCleanupRef = useRef<(() => void) | null>(null);
  const performLogoutRef = useRef<() => void>(() => {});
  const isOpenLojaRef = useRef<boolean | null>(null);
  const empresaIdLojaRef = useRef<number | null>(null);

  const setIsOpenLoja = useCallback((aberto: boolean) => {
    isOpenLojaRef.current = aberto;
    setIsOpenLojaState(aberto);
  }, []);

  const updateUser = useCallback((patch: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...patch };
      sessionStorage.setItem('user', JSON.stringify(next));
      return next;
    });
    if (patch.is_superadmin !== undefined) {
      setIsSuperadmin(patch.is_superadmin === true);
    }
  }, []);

  const refreshEmpresa = useCallback(async () => {
    const empresaId = user?.empresaId;
    if (!empresaId) return;
    const emp = await fetchEmpresaData(empresaId);
    if (emp) {
      setEmpresa(emp);
      setEmpresaNome(emp.fantasia || emp.razao_social || '');
      void preloadEmpresaLogomarca(emp.logomarca_paginas || emp.logomarca);
    }
  }, [user?.empresaId]);

  const fecharLojaRequest = useCallback(() => {
    const id = empresaIdLojaRef.current;
    const aberto = isOpenLojaRef.current;
    const token = sessionStorage.getItem('token');
    if (!id || !token || aberto !== true) return;
    isOpenLojaRef.current = false;
    setIsOpenLojaState(false);
    const url = `${getBaseURL()}/empresas/is-open`;
    void fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ id, is_open: 0 }),
      keepalive: true,
    }).catch(() => {});
  }, []);

  const rotasPermitidas = useMemo(() => buildRotasPermitidas(permissoes, irrestrito), [permissoes, irrestrito]);
  const homeRoute = useMemo(() => determineHomeRoute(rotasPermitidas, irrestrito), [rotasPermitidas, irrestrito]);

  const podeCadastrosPadrao = useMemo(
    () =>
      isSuperadmin ||
      permissoes.some(
        (p) => p.nome === FORM_GUIA_CADASTROS_PADRAO || isFormularioCadastrosPadrao(p.nome),
      ),
    [isSuperadmin, permissoes],
  );

  const temAcesso = useCallback(
    (rota: string): boolean => {
      if (rota === '/') return true;
      if (rota === '/agenda') return true;
      if (irrestrito) return true;
      if (rotasPermitidas.length === 0) return true;
      return rotasPermitidas.some((r) => rota === r || (rota.startsWith(r) && (rota.length === r.length || rota[r.length] === '/')));
    },
    [irrestrito, rotasPermitidas]
  );

  const temPermissao = useCallback(
    (rota: string, acao: string): boolean => {
      if (irrestrito) return true;
      const nomesFormulario = Object.keys(formRouteMap).filter((nome) => formRouteMap[nome] === rota);
      if (nomesFormulario.length === 0) return true;
      const formsPermitidos = permissoes.filter((p) => nomesFormulario.includes(p.nome));
      return formsPermitidos.some((p) => p.permissoes?.includes(acao));
    },
    [irrestrito, permissoes]
  );

  const clearSessionTimer = useCallback(() => {
    if (sessionTimerRef.current) {
      clearTimeout(sessionTimerRef.current);
      sessionTimerRef.current = null;
    }
    if (activityCleanupRef.current) {
      activityCleanupRef.current();
      activityCleanupRef.current = null;
    }
  }, []);

  const doLogout = useCallback((reason: string) => {
    fecharLojaRequest();
    clearSessionTimer();
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('permissoes');
    sessionStorage.removeItem('moduloInicialRedirectDone');
    sessionStorage.removeItem('empresaNome');
    setUser(null);
    setIsSuperadmin(false);
    setPermissoes([]);
    setIrrestrito(true);
    setEmpresaNome('');
    setEmpresa(null);
    if (window.location.pathname !== '/login') {
      saveRedirectPath(window.location.pathname);
      window.location.href = `/login?expired=1&message=${encodeURIComponent(reason)}`;
    }
  }, [clearSessionTimer, fecharLojaRequest]);

  performLogoutRef.current = () => doLogout('Sessão expirada por inatividade');

  const startSessionTimer = useCallback(() => {
    clearSessionTimer();
    const settings = getCachedSettings();
    const timeoutMinutes = settings?.sessionTimeout ?? 0;
    if (timeoutMinutes <= 0) return;

    const timeoutMs = timeoutMinutes * 60 * 1000;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const resetTimer = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        performLogoutRef.current();
      }, timeoutMs);
    };

    const handlers = INACTIVITY_EVENTS.map((event) => {
      const handler = () => resetTimer();
      window.addEventListener(event, handler, { passive: true });
      return { event, handler };
    });

    resetTimer();

    activityCleanupRef.current = () => {
      if (timer) clearTimeout(timer);
      handlers.forEach((h) => window.removeEventListener(h.event, h.handler));
    };
  }, [clearSessionTimer]);

  const initSessionTimer = useCallback(() => {
    fetchSettings().then(() => startSessionTimer()).catch(() => startSessionTimer());
  }, [startSessionTimer]);

  useEffect(() => {
    const token = sessionStorage.getItem('token');
    const userData = sessionStorage.getItem('user');
    if (token && userData) {
      (async () => {
        try {
          const parsedUser = JSON.parse(userData) as User;
          setUser(parsedUser);
          setIsSuperadmin(parsedUser.is_superadmin === true);
          initSessionTimer();
          const emp = extractEmpresa(parsedUser) ?? await fetchEmpresaData(parsedUser.empresaId);
          setEmpresa(emp);
          setEmpresaNome(emp?.fantasia || emp?.razao_social || '');
          void preloadEmpresaLogomarca(emp?.logomarca_paginas || emp?.logomarca);
          fetchPermissions()
            .then((data) => {
              setPermissoes(data.formularios);
              setIrrestrito(data.irrestrito);
              if (data.isSuperadmin !== undefined) {
                setIsSuperadmin(data.isSuperadmin);
              }
              sessionStorage.setItem('permissoes', JSON.stringify({ permissoes: data.formularios, irrestrito: data.irrestrito }));
            })
            .catch(() => {});
        } catch {
          sessionStorage.removeItem('token');
          sessionStorage.removeItem('user');
          sessionStorage.removeItem('permissoes');
        }
      })();
    }
    setLoading(false);
    return () => clearSessionTimer();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!user?.id) return;
    let cancelado = false;
    api.get('/perfil')
      .then((r) => {
        if (cancelado) return;
        const perfil = r.data as { nome?: string; email?: string; avatar?: string | null };
        const patch: Partial<User> = { avatar: perfil.avatar ?? null };
        if (perfil.nome !== undefined) patch.nome = perfil.nome;
        if (perfil.email !== undefined) patch.email = perfil.email;
        updateUser(patch);
      })
      .catch(() => {});
    return () => { cancelado = true; };
  }, [user?.id, updateUser]);

  useEffect(() => {
    empresaIdLojaRef.current = empresa?.id ?? null;
    if (!empresa?.id) return;
    let cancelado = false;
    api.get('/auth/empresas')
      .then((r) => {
        if (cancelado) return;
        const lista = r.data as Empresa[];
        const atual = Array.isArray(lista) ? lista.find((e) => e.id === empresa.id) : null;
        if (atual) {
          setEmpresa((prev) => (prev ? { ...prev, ...atual } : atual));
          void preloadEmpresaLogomarca(atual.logomarca_paginas || atual.logomarca);
          const aberto = (atual.is_open ?? 0) === 1;
          isOpenLojaRef.current = aberto;
          setIsOpenLojaState(aberto);
        }
      })
      .catch(() => {});
    return () => { cancelado = true; };
  }, [empresa?.id]);

  useEffect(() => {
    const onPageHide = () => fecharLojaRequest();
    const onPageShow = (e: PageTransitionEvent) => {
      const empId = empresaIdLojaRef.current;
      if (!e.persisted || !empId) return;
      api.get('/auth/empresas')
        .then((r) => {
          const lista = r.data as Empresa[];
          const atual = Array.isArray(lista) ? lista.find((x) => x.id === empId) : null;
          if (atual && empresaIdLojaRef.current === empId) {
            const aberto = (atual.is_open ?? 0) === 1;
            isOpenLojaRef.current = aberto;
            setIsOpenLojaState(aberto);
          }
        })
        .catch(() => {});
    };
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('beforeunload', onPageHide);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('beforeunload', onPageHide);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, [fecharLojaRequest]);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      fecharLojaRequest();
      clearSessionTimer();
      setUser(null);
      setIsSuperadmin(false);
      setPermissoes([]);
      setIrrestrito(true);
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('user');
      sessionStorage.removeItem('permissoes');
      if (window.location.pathname !== '/login') {
        saveRedirectPath(window.location.pathname);
        window.location.href = `/login?expired=1&message=${encodeURIComponent(detail || 'Sessão expirada')}`;
      }
    };
    const refreshHandler = () => { startSessionTimer(); };
    window.addEventListener('auth:unauthorized', handler);
    window.addEventListener('settings:saved', refreshHandler);
    return () => {
      window.removeEventListener('auth:unauthorized', handler);
      window.removeEventListener('settings:saved', refreshHandler);
      clearSessionTimer();
    };
  }, [clearSessionTimer, startSessionTimer, fecharLojaRequest]);

  const login = useCallback(async (login: string, senha: string, pin?: string, empresa?: number | string) => {
    const body = pin
      ? { pin, empresa: Number(empresa) || 1 }
      : { login, senha, empresa: empresa || undefined };
    const response = await api.post('/auth/login', body);
    const data = response.data as User;
    sessionStorage.setItem('token', data.token);
    sessionStorage.setItem('user', JSON.stringify(data));
    sessionStorage.removeItem('moduloInicialRedirectDone');
    setUser(data);
    setIsSuperadmin(data.is_superadmin === true);
    const emp = extractEmpresa(data) ?? await fetchEmpresaData(data.empresaId);
    setEmpresa(emp);
    setEmpresaNome(emp?.fantasia || emp?.razao_social || '');
    void preloadEmpresaLogomarca(emp?.logomarca_paginas || emp?.logomarca);
    try {
      const permData = await fetchPermissions();
      setPermissoes(permData.formularios);
      setIrrestrito(permData.irrestrito);
      if (permData.isSuperadmin !== undefined) {
        setIsSuperadmin(permData.isSuperadmin);
      }
      sessionStorage.setItem('permissoes', JSON.stringify({ permissoes: permData.formularios, irrestrito: permData.irrestrito }));
    } catch {
      setPermissoes([]);
      setIrrestrito(true);
    }
    initSessionTimer();
  }, [initSessionTimer]);

  const logout = useCallback(() => {
    doLogout('Logout manual');
  }, [doLogout]);

  const pausarTimerInatividade = useCallback(() => {
    clearSessionTimer();
  }, [clearSessionTimer]);

  const retomarTimerInatividade = useCallback(() => {
    startSessionTimer();
  }, [startSessionTimer]);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isSuperadmin, permissoes, rotasPermitidas, irrestrito, homeRoute, empresaNome, empresa, refreshEmpresa, isOpenLoja, setIsOpenLoja, login, logout, updateUser, temAcesso, temPermissao, podeCadastrosPadrao, loading, pausarTimerInatividade, retomarTimerInatividade }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
}
