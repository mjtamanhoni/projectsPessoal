export type TipoCalculo =
  | 'padrao'
  | 'cientifica'
  | 'programador'
  | 'datas'
  | 'horas'
  | 'conversoes';

export interface ItemHistorico {
  id: string;
  tipo: TipoCalculo;
  expressao: string;
  resultado: string;
  criadoEm: string;
}

export interface GrupoHistorico {
  dia: string;
  label: string;
  itens: ItemHistorico[];
}

const PREFIXO = 'calculadora:historico';
const LIMITE = 200;

export const ROTULOS_TIPO: Record<TipoCalculo, string> = {
  padrao: 'Padrão',
  cientifica: 'Científica',
  programador: 'Programador',
  datas: 'Datas',
  horas: 'Horas',
  conversoes: 'Conversões',
};

export function rotuloTipo(tipo: TipoCalculo): string {
  return ROTULOS_TIPO[tipo] ?? tipo;
}

function chave(usuarioId?: number | null): string {
  return `${PREFIXO}:${usuarioId ?? 'anon'}`;
}

function gerarId(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
  } catch {
    // usa o fallback abaixo
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function ehItemValido(valor: unknown): valor is ItemHistorico {
  if (!valor || typeof valor !== 'object') return false;
  const item = valor as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    typeof item.tipo === 'string' &&
    typeof item.expressao === 'string' &&
    typeof item.resultado === 'string' &&
    typeof item.criadoEm === 'string' &&
    !Number.isNaN(Date.parse(item.criadoEm))
  );
}

export function carregarHistorico(usuarioId?: number | null): ItemHistorico[] {
  try {
    const bruto = localStorage.getItem(chave(usuarioId));
    if (!bruto) return [];
    const dados: unknown = JSON.parse(bruto);
    const lista = Array.isArray(dados) ? dados : [];
    return lista
      .filter(ehItemValido)
      .sort((a, b) => Date.parse(b.criadoEm) - Date.parse(a.criadoEm))
      .slice(0, LIMITE);
  } catch {
    return [];
  }
}

export function salvarHistorico(itens: ItemHistorico[], usuarioId?: number | null): void {
  try {
    localStorage.setItem(chave(usuarioId), JSON.stringify(itens.slice(0, LIMITE)));
  } catch {
    // storage indisponível ou cheio: ignora
  }
}

export function criarItem(
  tipo: TipoCalculo,
  expressao: string,
  resultado: string,
  criadoEm: Date = new Date()
): ItemHistorico {
  return {
    id: gerarId(),
    tipo,
    expressao,
    resultado,
    criadoEm: criadoEm.toISOString(),
  };
}

export function adicionarItem(itens: ItemHistorico[], item: ItemHistorico): ItemHistorico[] {
  return [item, ...itens].slice(0, LIMITE);
}

export function removerItem(itens: ItemHistorico[], id: string): ItemHistorico[] {
  return itens.filter((item) => item.id !== id);
}

export function diaLocal(iso: string): string {
  const data = new Date(iso);
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export function removerDia(itens: ItemHistorico[], dia: string): ItemHistorico[] {
  return itens.filter((item) => diaLocal(item.criadoEm) !== dia);
}

function formatarDia(dia: string): string {
  const [ano, mes, d] = dia.split('-');
  return `${d}/${mes}/${ano}`;
}

export function agruparPorDia(
  itens: ItemHistorico[],
  agora: Date = new Date()
): GrupoHistorico[] {
  const mapa = new Map<string, ItemHistorico[]>();
  for (const item of itens) {
    const dia = diaLocal(item.criadoEm);
    const lista = mapa.get(dia);
    if (lista) lista.push(item);
    else mapa.set(dia, [item]);
  }

  const hoje = diaLocal(agora.toISOString());
  const ontemData = new Date(agora);
  ontemData.setDate(ontemData.getDate() - 1);
  const ontem = diaLocal(ontemData.toISOString());

  return Array.from(mapa.entries())
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([dia, lista]) => ({
      dia,
      label: dia === hoje ? 'Hoje' : dia === ontem ? 'Ontem' : formatarDia(dia),
      itens: lista.sort((a, b) => Date.parse(b.criadoEm) - Date.parse(a.criadoEm)),
    }));
}

export function horaLocal(iso: string): string {
  const data = new Date(iso);
  const horas = String(data.getHours()).padStart(2, '0');
  const minutos = String(data.getMinutes()).padStart(2, '0');
  return `${horas}:${minutos}`;
}
