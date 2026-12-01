export interface EmpresaPublic {
  id: number;
  razao_social: string;
  fantasia: string;
  cnpj_cpf?: string;
  telefone?: string;
  celular?: string;
  email?: string;
  logomarca?: string;
}

export interface LoginResponse {
  id: number;
  nome: string;
  email: string;
  usuario: string;
  token: string;
  empresa: number;
  is_superadmin: boolean;
  cpf?: string;
  celular?: string;
  endereco?: string;
  avatar?: string;
  tem_foto_rosto?: boolean;
  empresa_info?: EmpresaPublic;
}

export interface Cliente {
  id: number;
  nome: string;
  status?: number;
}

export interface Servico {
  id: number;
  nome: string;
  valor_hora?: number;
  horas_minimas?: string;
}

export interface PontoUltimo {
  id: number;
  data: string;
  hora: string;
  tipo: 'E' | 'S' | string;
}

export interface PontoStatus {
  tipo: 'E' | 'S';
  ultimo: PontoUltimo | null;
  diaEmAberto: boolean;
  dataEmAberto?: string;
  horaSugeridaFechamento?: string;
}

export interface PontoLancamento {
  id: number;
  data_servico: string;
  hora_lancamento: string;
  tipo_lancamento: 'E' | 'S' | string;
  cliente_id: number;
  servico_id: number;
  cliente_nome?: string;
  servico_nome?: string;
  latitude?: number | null;
  longitude?: number | null;
  tem_foto?: boolean;
  observacoes?: string | null;
}

export interface Perfil {
  id: number;
  empresa_id: number;
  empresa_nome: string;
  nome: string;
  email: string;
  cpf: string;
  celular: string;
  endereco: string;
  avatar: string;
  tem_foto_rosto: boolean;
}

export interface ServerEndpoint {
  host: string;
  port: number;
}

export interface CadastroInput {
  empresa: string;
  cpf: string;
  nome: string;
  celular: string;
  email: string;
  senha: string;
  endereco: string;
  foto_rosto: string;
  foto_perfil?: string;
}

export interface RegistrarPontoInput {
  cliente_id: number;
  servico_id: number;
  latitude: number;
  longitude: number;
  foto: string;
  observacoes?: string;
}

export interface RegistrarPontoResponse {
  mensagem: string;
  id: number;
  tipo: 'E' | 'S';
  data: string;
  hora: string;
}

const SERVER_KEY = 'ponto.server';
const SERVERS_KEY = 'ponto.servers';
const ACTIVE_SERVER_KEY = 'ponto.activeServer';
export const TOKEN_KEY = 'ponto.token';
const REQUEST_TIMEOUT_MS = 20000;

export const SERVIDOR_PADRAO: ServerEndpoint = {
  host: import.meta.env.VITE_SERVER_HOST || 'localhost',
  port: parseInt(import.meta.env.VITE_SERVER_PORT || '9001', 10),
};

export function sameServer(a: ServerEndpoint, b: ServerEndpoint): boolean {
  return a.host === b.host && a.port === b.port;
}

function lerServidorAtivoSalvo(): ServerEndpoint | null {
  try {
    const raw = localStorage.getItem(ACTIVE_SERVER_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Partial<ServerEndpoint>;
    if (!c || !c.host) return null;
    return { host: String(c.host), port: Number(c.port) || SERVIDOR_PADRAO.port };
  } catch {
    return null;
  }
}

function getServerConfigLegacy(): ServerEndpoint {
  try {
    const raw = localStorage.getItem(SERVER_KEY);
    if (raw) {
      const c = JSON.parse(raw) as Partial<ServerEndpoint>;
      if (c && c.host) return { host: String(c.host), port: Number(c.port) || SERVIDOR_PADRAO.port };
    }
  } catch {
    /* ignora */
  }
  return { ...SERVIDOR_PADRAO };
}

export function getServidorAtivo(): ServerEndpoint {
  const servers = getServerList();
  const salvo = lerServidorAtivoSalvo();
  if (salvo) {
    const encontrado = servers.find((server) => sameServer(server, salvo));
    if (encontrado) return encontrado;
  }
  return servers[0];
}

export function setServidorAtivo(server: ServerEndpoint) {
  try {
    localStorage.setItem(
      ACTIVE_SERVER_KEY,
      JSON.stringify({
        host: server.host.trim(),
        port: Number(server.port) || SERVIDOR_PADRAO.port,
      })
    );
  } catch {
    /* ignora */
  }
}

export function getServerConfig(): ServerEndpoint {
  return getServidorAtivo();
}

export function getUploadsUrl(caminho?: string | null): string | null {
  const rel = (caminho ?? '').trim();
  if (!rel) return null;
  const { host, port } = getServidorAtivo();
  return `http://${host}:${port}/uploads/${rel.replace(/^\/+/, '')}`;
}

export function getServerList(): ServerEndpoint[] {
  try {
    const raw = localStorage.getItem(SERVERS_KEY);
    if (raw) {
      const list = JSON.parse(raw) as ServerEndpoint[];
      if (Array.isArray(list) && list.length > 0) {
        const valid = list
          .filter((s) => s && s.host)
          .map((s) => ({ host: String(s.host), port: Number(s.port) || SERVIDOR_PADRAO.port }));
        if (valid.length > 0) return valid;
      }
    }
  } catch {
    /* ignora */
  }
  return [getServerConfigLegacy()];
}

export function setServerList(list: ServerEndpoint[]) {
  const valid = list
    .filter((s) => s && s.host.trim())
    .map((s) => ({ host: s.host.trim(), port: Number(s.port) || SERVIDOR_PADRAO.port }));
  if (valid.length === 0) return;
  localStorage.setItem(SERVERS_KEY, JSON.stringify(valid));
  localStorage.setItem(SERVER_KEY, JSON.stringify(valid[0]));
  const salvo = lerServidorAtivoSalvo();
  const ativo = salvo ? valid.find((server) => sameServer(server, salvo)) : undefined;
  localStorage.setItem(ACTIVE_SERVER_KEY, JSON.stringify(ativo ?? valid[0]));
}

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem('ponto.user');
    localStorage.removeItem('ponto.empresa');
  } catch {
    /* ignora */
  }
}

async function request(path: string, options: RequestInit = {}, autenticado = true): Promise<Response> {
  const headers: Record<string, string> = { ...((options.headers as Record<string, string>) ?? {}) };
  headers['X-App-Source'] = 'ponto_online';
  if (options.body) headers['Content-Type'] = 'application/json';
  if (autenticado) {
    const token = getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  const ativo = getServidorAtivo();
  const servers = getServerList();
  const ordem = [ativo, ...servers.filter((s) => !sameServer(s, ativo))];

  let res: Response | null = null;

  for (const srv of ordem) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      res = await fetch(`http://${srv.host}:${srv.port}${path}`, { ...options, headers, signal: controller.signal });
      clearTimeout(timer);
      break;
    } catch {
      clearTimeout(timer);
    }
  }

  if (!res) {
    const { host, port } = getServerConfig();
    throw new Error(
      `Não foi possível conectar ao servidor (${host}:${port}). Confira o endereço em Configurações.`
    );
  }

  if (res.status === 401 && autenticado) {
    clearSession();
    window.dispatchEvent(new CustomEvent('ponto:unauthorized'));
  }

  return res;
}

async function parseResponse(res: Response): Promise<unknown> {
  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    /* sem corpo */
  }
  if (!res.ok) {
    const d = data as { erro?: string; error?: string } | null;
    throw new Error(d?.erro || d?.error || `Erro ${res.status}`);
  }
  return data;
}

export function extrairErro(e: unknown): string {
  if (e instanceof Error) return e.message;
  return 'Erro desconhecido';
}

export async function testServer(host: string, port: number): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`http://${host}:${port}/health`, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } catch {
    throw new Error('Servidor não encontrado');
  } finally {
    clearTimeout(timer);
  }
}

export async function loginApi(body: {
  login?: string;
  senha?: string;
  empresa: number | string;
}): Promise<LoginResponse> {
  const res = await request('/usuario/login', { method: 'POST', body: JSON.stringify(body) }, false);
  return (await parseResponse(res)) as LoginResponse;
}

export async function cadastroApi(body: CadastroInput): Promise<LoginResponse> {
  const res = await request('/pontoApp/cadastro', { method: 'POST', body: JSON.stringify(body) }, false);
  return (await parseResponse(res)) as LoginResponse;
}

export async function getPerfil(): Promise<Perfil> {
  const res = await request('/pontoApp/perfil');
  return (await parseResponse(res)) as Perfil;
}

export interface PerfilAtualizacao {
  mensagem: string;
  celular: string;
  endereco: string;
  avatar?: string;
  tem_foto_rosto: boolean;
}

export async function atualizarPerfil(body: {
  celular?: string;
  endereco?: string;
  foto_rosto?: string;
  foto_perfil?: string;
  senha?: string;
}): Promise<PerfilAtualizacao> {
  const res = await request('/pontoApp/perfil', { method: 'PUT', body: JSON.stringify(body) });
  return (await parseResponse(res)) as PerfilAtualizacao;
}

export async function getStatus(): Promise<PontoStatus> {
  const res = await request('/pontoApp/status');
  return (await parseResponse(res)) as PontoStatus;
}

export async function listarLancamentos(ano: number, mes: number): Promise<PontoLancamento[]> {
  const res = await request(
    `/pontoApp/lancamentos?ano=${encodeURIComponent(String(ano))}&mes=${encodeURIComponent(String(mes))}`
  );
  return (await parseResponse(res)) as PontoLancamento[];
}

export async function registrarPonto(body: RegistrarPontoInput): Promise<RegistrarPontoResponse> {
  const res = await request('/pontoApp/ponto', { method: 'POST', body: JSON.stringify(body) });
  return (await parseResponse(res)) as RegistrarPontoResponse;
}

export async function listarClientes(): Promise<Cliente[]> {
  const res = await request('/cliente');
  return (await parseResponse(res)) as Cliente[];
}

export async function listarServicos(): Promise<Servico[]> {
  const res = await request('/servico');
  return (await parseResponse(res)) as Servico[];
}

export const VERSAO_APP: string = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '0.0.0';
