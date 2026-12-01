import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  clearSession,
  loginApi,
  TOKEN_KEY,
  type EmpresaPublic,
  type LoginResponse,
} from './api';

const USER_KEY = 'ponto.user';
const EMPRESA_KEY = 'ponto.empresa';
const ULTIMO_CNPJ_KEY = 'ponto.ultimoCnpj';

interface AuthState {
  autenticado: boolean;
  usuario: LoginResponse | null;
  empresa: EmpresaPublic | null;
  login: (cnpjCpf: string, login: string, senha: string) => Promise<void>;
  aplicarSessao: (data: LoginResponse) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthState | null>(null);

function lerStorage<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function getUltimoCnpj(): string {
  try {
    return localStorage.getItem(ULTIMO_CNPJ_KEY) || '';
  } catch {
    return '';
  }
}

export function salvarUltimoCnpj(cnpj: string) {
  try {
    localStorage.setItem(ULTIMO_CNPJ_KEY, cnpj);
  } catch {
    /* ignora */
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<LoginResponse | null>(() => lerStorage<LoginResponse>(USER_KEY));
  const [empresa, setEmpresa] = useState<EmpresaPublic | null>(() => lerStorage<EmpresaPublic>(EMPRESA_KEY));

  const logout = useCallback(() => {
    setUsuario(null);
    setEmpresa(null);
    clearSession();
  }, []);

  useEffect(() => {
    const onUnauthorized = () => logout();
    window.addEventListener('ponto:unauthorized', onUnauthorized);
    return () => window.removeEventListener('ponto:unauthorized', onUnauthorized);
  }, [logout]);

  const aplicarSessao = useCallback((data: LoginResponse) => {
    const empresaData: EmpresaPublic = data.empresa_info ?? {
      id: data.empresa,
      razao_social: '',
      fantasia: '',
    };
    setUsuario(data);
    setEmpresa(empresaData);
    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(data));
    localStorage.setItem(EMPRESA_KEY, JSON.stringify(empresaData));
  }, []);

  const login = async (cnpjCpf: string, login: string, senha: string) => {
    const data = await loginApi({ login, senha, empresa: cnpjCpf });
    aplicarSessao(data);
    salvarUltimoCnpj(cnpjCpf);
  };

  return (
    <AuthContext.Provider
      value={{ autenticado: !!usuario && !!empresa, usuario, empresa, login, aplicarSessao, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider');
  return ctx;
}
