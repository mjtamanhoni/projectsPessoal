import axios from 'axios';
import type { Request } from 'express';

export interface CidadeUsuario {
  cidade: string;
  uf: string;
}

interface CacheGeo {
  valor: CidadeUsuario | null;
  expira: number;
}

const TTL_SUCESSO_MS = 24 * 60 * 60 * 1000;
const TTL_FALHA_MS = 60 * 60 * 1000;
const MAX_CACHE = 500;
const cache = new Map<string, CacheGeo>();

function normalizarIp(valor: string): string {
  let ip = String(valor || '').trim();
  if (ip.startsWith('::ffff:')) ip = ip.slice(7);
  const zona = ip.indexOf('%');
  if (zona >= 0) ip = ip.slice(0, zona);
  return ip;
}

function ehIpv4Publico(ip: string): boolean {
  const partes = ip.split('.');
  if (partes.length !== 4) return false;
  const octetos = partes.map((p) => Number(p));
  if (octetos.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return false;
  const [a, b] = octetos;
  if (a === 0 || a === 10 || a === 127 || a >= 224) return false;
  if (a === 100 && b >= 64 && b <= 127) return false;
  if (a === 169 && b === 254) return false;
  if (a === 172 && b >= 16 && b <= 31) return false;
  if (a === 192 && b === 168) return false;
  return true;
}

function ehIpPublico(ip: string): boolean {
  if (!ip) return false;
  if (ip.includes('.')) return ehIpv4Publico(ip);
  if (!ip.includes(':')) return false;
  const minusculo = ip.toLowerCase();
  if (minusculo === '::' || minusculo === '::1') return false;
  if (minusculo.startsWith('fc') || minusculo.startsWith('fd')) return false;
  if (minusculo.startsWith('fe8') || minusculo.startsWith('fe9') || minusculo.startsWith('fea') || minusculo.startsWith('feb')) return false;
  return true;
}

function obterIpCliente(req: Request): string {
  const direto = normalizarIp(req.ip || req.socket?.remoteAddress || '');
  if (ehIpPublico(direto)) return direto;

  const encaminhado = req.headers['x-forwarded-for'];
  const bruto = Array.isArray(encaminhado) ? encaminhado.join(',') : String(encaminhado || '');
  for (const parte of bruto.split(',')) {
    const ip = normalizarIp(parte);
    if (ehIpPublico(ip)) return ip;
  }

  return direto;
}

async function consultarGeoIp(ip: string): Promise<CidadeUsuario | null> {
  try {
    const { data } = await axios.get(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      timeout: 2500,
      headers: { 'User-Agent': 'MJTSystems-Gestor/1.0' },
    });
    if (!data || data.success === false) return null;
    const cidade = String(data.city || '').trim();
    if (!cidade) return null;
    const uf = String(data.region_code || '').trim().toUpperCase().slice(0, 2);
    return { cidade: cidade.slice(0, 120), uf };
  } catch {
    return null;
  }
}

export async function localizarCidadePorIp(req: Request): Promise<CidadeUsuario | null> {
  const ip = obterIpCliente(req);
  if (!ehIpPublico(ip)) return null;

  const agora = Date.now();
  const emCache = cache.get(ip);
  if (emCache && emCache.expira > agora) return emCache.valor;

  const valor = await consultarGeoIp(ip);
  if (cache.size >= MAX_CACHE) {
    const primeiro = cache.keys().next().value;
    if (primeiro) cache.delete(primeiro);
  }
  cache.set(ip, {
    valor,
    expira: agora + (valor ? TTL_SUCESSO_MS : TTL_FALHA_MS),
  });
  return valor;
}

export async function adicionarCidadeAoCorpo(req: Request, corpo: unknown): Promise<unknown> {
  if (!corpo || typeof corpo !== 'object' || Array.isArray(corpo)) return corpo;
  const dados = corpo as Record<string, unknown>;
  if (typeof dados.cidade === 'string' && dados.cidade.trim() !== '') return dados;

  const temDadosSolicitacao = ['cliente', 'mensagem', 'comprovante_base64'].some(
    (campo) => typeof dados[campo] === 'string' && String(dados[campo]).trim() !== ''
  );
  if (!temDadosSolicitacao) return dados;

  const geo = await localizarCidadePorIp(req);
  if (!geo) return dados;
  return { ...dados, cidade: geo.cidade, uf: geo.uf };
}
