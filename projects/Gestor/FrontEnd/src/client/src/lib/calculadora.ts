export function parseNumero(valor: string): number | null {
  const texto = valor.trim();
  if (!texto) return null;
  let normalizado = texto;
  if (normalizado.includes(',')) {
    normalizado = normalizado.replace(/\./g, '').replace(',', '.');
  }
  if (!/^-?\d*\.?\d*$/.test(normalizado)) return null;
  if (normalizado === '' || normalizado === '-' || normalizado === '.') return null;
  const numero = Number(normalizado);
  return Number.isFinite(numero) ? numero : null;
}

export function formatarNumero(valor: number, maxFrac = 10): string {
  if (!Number.isFinite(valor)) return 'Erro';
  const precisao = Number(valor.toPrecision(12));
  return new Intl.NumberFormat('pt-BR', {
    maximumFractionDigits: maxFrac,
  }).format(precisao);
}

/**
 * Converte um número para o formato aceito nos campos de expressão da
 * calculadora (sem separador de milhar e com vírgula decimal), permitindo
 * reutilizar o resultado anterior como base de um novo cálculo.
 */
export function numeroParaEntrada(valor: number): string {
  if (!Number.isFinite(valor)) return '0';
  let texto = Number(valor.toPrecision(12)).toString();
  if (texto.includes('e') || texto.includes('E')) {
    texto = valor.toFixed(10);
  }
  if (texto.includes('.')) {
    texto = texto.replace(/0+$/, '').replace(/\.$/, '');
  }
  if (!texto || texto === '-') return '0';
  return texto.replace('.', ',');
}

/** Remove caracteres inválidos digitados na calculadora padrão. */
export function sanitizarEntradaPadrao(texto: string): string {
  return texto.replace(/[^0-9+\-*/×÷(),.\s]/g, '');
}

/** Remove caracteres inválidos digitados na calculadora científica. */
export function sanitizarEntradaCientifica(texto: string): string {
  return texto.replace(/[^0-9A-Za-z+\-*/^!%(),.\s×÷π]/g, '');
}

function criarDataUTC(ano: number, mes: number, dia: number): Date {
  const data = new Date(0);
  data.setUTCHours(0, 0, 0, 0);
  data.setUTCFullYear(ano, mes, dia);
  return data;
}

export function somarMeses(data: Date, meses: number): Date {
  const ano = data.getUTCFullYear();
  const dia = data.getUTCDate();
  const mesAlvo = data.getUTCMonth() + meses;
  const anoFinal = ano + Math.floor(mesAlvo / 12);
  const mesFinal = ((mesAlvo % 12) + 12) % 12;
  const ultimoDia = criarDataUTC(anoFinal, mesFinal + 1, 0).getUTCDate();
  return criarDataUTC(anoFinal, mesFinal, Math.min(dia, ultimoDia));
}

export type UnidadeData = 'dias' | 'meses' | 'anos';
export type UnidadeHora = 'horas' | 'minutos' | 'segundos';
export type Operacao = 'somar' | 'subtrair';

export function somarData(
  data: Date,
  quantidade: number,
  unidade: UnidadeData,
  operacao: Operacao
): Date | null {
  if (!Number.isFinite(quantidade)) return null;
  const total = Math.trunc(quantidade) * (operacao === 'somar' ? 1 : -1);
  if (unidade === 'dias') {
    const base = criarDataUTC(data.getUTCFullYear(), data.getUTCMonth(), data.getUTCDate());
    return new Date(base.getTime() + total * 86400000);
  }
  if (unidade === 'meses') return somarMeses(data, total);
  return somarMeses(data, total * 12);
}

export function somarHora(
  segundosBase: number,
  quantidade: number,
  unidade: UnidadeHora,
  operacao: Operacao
): number | null {
  if (!Number.isFinite(quantidade)) return null;
  const fator = unidade === 'horas' ? 3600 : unidade === 'minutos' ? 60 : 1;
  const total = Math.trunc(quantidade) * fator * (operacao === 'somar' ? 1 : -1);
  return segundosBase + total;
}

export interface ResultadoDiferencaDatas {
  dias: number;
  meses: number;
  anos: number;
  real: { anos: number; meses: number; dias: number };
}

export function diferencaDatas(inicio: Date, fim: Date): ResultadoDiferencaDatas {
  const inicioUTC = criarDataUTC(inicio.getUTCFullYear(), inicio.getUTCMonth(), inicio.getUTCDate());
  const fimUTC = criarDataUTC(fim.getUTCFullYear(), fim.getUTCMonth(), fim.getUTCDate());
  const menor = inicioUTC <= fimUTC ? inicioUTC : fimUTC;
  const maior = inicioUTC <= fimUTC ? fimUTC : inicioUTC;

  const dias = Math.round((maior.getTime() - menor.getTime()) / 86400000);
  let totalMeses =
    (maior.getUTCFullYear() - menor.getUTCFullYear()) * 12 +
    (maior.getUTCMonth() - menor.getUTCMonth());
  if (somarMeses(menor, totalMeses) > maior) totalMeses -= 1;

  const referencia = somarMeses(menor, totalMeses);
  const diasRestantes = Math.round((maior.getTime() - referencia.getTime()) / 86400000);
  const anos = Math.floor(totalMeses / 12);
  const meses = totalMeses % 12;

  return {
    dias,
    meses: totalMeses,
    anos,
    real: { anos, meses, dias: diasRestantes },
  };
}

export function formatarHora(totalSegundos: number): string {
  const bruto = Math.round(totalSegundos);
  const segundos = ((bruto % 86400) + 86400) % 86400;
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const resto = segundos % 60;
  return [horas, minutos, resto].map((n) => String(n).padStart(2, '0')).join(':');
}

export interface ResultadoDiferencaHoras {
  segundos: number;
  minutos: number;
  horas: number;
  real: string;
}

export function diferencaHoras(inicioSegundos: number, fimSegundos: number): ResultadoDiferencaHoras {
  let total = fimSegundos - inicioSegundos;
  if (total < 0) total += 86400;
  return {
    segundos: total,
    minutos: Math.floor(total / 60),
    horas: Math.floor(total / 3600),
    real: formatarHora(total),
  };
}

export function mascaraData(valor: string): string {
  const digitos = valor.replace(/\D/g, '').slice(0, 8);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 4) return `${digitos.slice(0, 2)}/${digitos.slice(2)}`;
  return `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}/${digitos.slice(4)}`;
}

export function parseDataBR(valor: string): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor.trim());
  if (!match) return null;
  const dia = Number(match[1]);
  const mes = Number(match[2]);
  const ano = Number(match[3]);
  const data = criarDataUTC(ano, mes - 1, dia);
  if (
    data.getUTCFullYear() !== ano ||
    data.getUTCMonth() !== mes - 1 ||
    data.getUTCDate() !== dia
  ) {
    return null;
  }
  return data;
}

export function formatarDataBR(data: Date): string {
  const dia = String(data.getUTCDate()).padStart(2, '0');
  const mes = String(data.getUTCMonth() + 1).padStart(2, '0');
  const ano = String(data.getUTCFullYear()).padStart(4, '0');
  return `${dia}/${mes}/${ano}`;
}

export function diaDaSemana(data: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    timeZone: 'UTC',
  }).format(data);
}

export function mascaraHora(valor: string): string {
  const digitos = valor.replace(/\D/g, '').slice(0, 6);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 4) return `${digitos.slice(0, 2)}:${digitos.slice(2)}`;
  return `${digitos.slice(0, 2)}:${digitos.slice(2, 4)}:${digitos.slice(4)}`;
}

export function parseHora(valor: string): number | null {
  const match = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(valor.trim());
  if (!match) return null;
  const horas = Number(match[1]);
  const minutos = Number(match[2]);
  const segundos = Number(match[3] ?? 0);
  if (horas > 23 || minutos > 59 || segundos > 59) return null;
  return horas * 3600 + minutos * 60 + segundos;
}

/**
 * Máscara de duração no formato hh:mm:ss. As horas podem ter mais de dois
 * dígitos (ex.: 210:10:12), pois o valor representa um tempo acumulado.
 */
export function mascaraTempo(valor: string): string {
  const digitos = valor.replace(/\D/g, '').slice(0, 10);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 4) return `${digitos.slice(0, 2)}:${digitos.slice(2)}`;
  if (digitos.length <= 6) {
    return `${digitos.slice(0, 2)}:${digitos.slice(2, 4)}:${digitos.slice(4)}`;
  }
  return `${digitos.slice(0, digitos.length - 4)}:${digitos.slice(-4, -2)}:${digitos.slice(-2)}`;
}

/** Converte uma duração hh:mm:ss em segundos, aceitando horas acima de 23. */
export function parseTempo(valor: string): number | null {
  const match = /^(\d+):([0-5]\d)(?::([0-5]\d))?$/.exec(valor.trim());
  if (!match) return null;
  const horas = Number(match[1]);
  const minutos = Number(match[2]);
  const segundos = Number(match[3] ?? 0);
  if (!Number.isFinite(horas)) return null;
  return horas * 3600 + minutos * 60 + segundos;
}

/** Formata uma duração em hh:mm:ss sem dar a volta em 24h (ex.: 53:29:24). */
export function formatarTempo(totalSegundos: number): string {
  if (!Number.isFinite(totalSegundos)) return 'Erro';
  const bruto = Math.round(totalSegundos);
  const negativo = bruto < 0;
  const absoluto = Math.abs(bruto);
  const horas = Math.floor(absoluto / 3600);
  const minutos = Math.floor((absoluto % 3600) / 60);
  const segundos = absoluto % 60;
  const texto = [horas, minutos, segundos]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
  return negativo ? `-${texto}` : texto;
}

export function operarTempos(tempoA: number, tempoB: number, operacao: Operacao): number {
  return operacao === 'somar' ? tempoA + tempoB : tempoA - tempoB;
}

export function tempoEmHoras(segundos: number): number {
  return segundos / 3600;
}

export function valorDoTempo(segundos: number, valorHora: number): number | null {
  if (!Number.isFinite(segundos) || !Number.isFinite(valorHora)) return null;
  return tempoEmHoras(segundos) * valorHora;
}

export function formatarMoeda(valor: number): string {
  if (!Number.isFinite(valor)) return 'Erro';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(valor.toPrecision(12)));
}

type Token =
  | { tipo: 'numero'; valor: number }
  | { tipo: 'operador'; valor: string }
  | { tipo: 'parentese'; valor: '(' | ')' };

function tokenizar(entrada: string): Token[] {
  const texto = entrada.replace(/,/g, '.');
  const tokens: Token[] = [];
  let i = 0;
  while (i < texto.length) {
    const caractere = texto[i];
    if (caractere === ' ') {
      i += 1;
      continue;
    }
    if (caractere === '(' || caractere === ')') {
      tokens.push({ tipo: 'parentese', valor: caractere });
      i += 1;
      continue;
    }
    if ('+-*/×÷'.includes(caractere)) {
      tokens.push({ tipo: 'operador', valor: caractere });
      i += 1;
      continue;
    }
    if (/[0-9.]/.test(caractere)) {
      let numero = '';
      while (i < texto.length && /[0-9.]/.test(texto[i])) {
        numero += texto[i];
        i += 1;
      }
      if (numero === '.' || (numero.match(/\./g) ?? []).length > 1) {
        throw new Error('Número inválido');
      }
      tokens.push({ tipo: 'numero', valor: Number(numero) });
      continue;
    }
    throw new Error('Caractere inválido');
  }
  return tokens;
}

export function avaliarExpressao(expressao: string): number {
  const tokens = tokenizar(expressao);
  if (tokens.length === 0) throw new Error('Expressão vazia');
  let pos = 0;

  const atual = (): Token | undefined => tokens[pos];
  const consumir = (): Token => tokens[pos++];

  const parseFator = (): number => {
    const token = atual();
    if (!token) throw new Error('Expressão incompleta');
    if (token.tipo === 'operador' && token.valor === '-') {
      consumir();
      return -parseFator();
    }
    if (token.tipo === 'operador' && token.valor === '+') {
      consumir();
      return parseFator();
    }
    if (token.tipo === 'numero') {
      consumir();
      return token.valor;
    }
    if (token.tipo === 'parentese' && token.valor === '(') {
      consumir();
      const valor = parseSoma();
      const fecha = atual();
      if (!fecha || fecha.tipo !== 'parentese' || fecha.valor !== ')') {
        throw new Error('Parênteses não fechados');
      }
      consumir();
      return valor;
    }
    throw new Error('Expressão inválida');
  };

  const parseProduto = (): number => {
    let valor = parseFator();
    while (true) {
      const token = atual();
      if (!token || token.tipo !== 'operador') break;
      if (token.valor === '+' || token.valor === '-') break;
      if (!'*/×÷'.includes(token.valor)) break;
      consumir();
      const direita = parseFator();
      if (token.valor === '/' || token.valor === '÷') {
        if (direita === 0) throw new Error('Divisão por zero');
        valor /= direita;
      } else {
        valor *= direita;
      }
    }
    return valor;
  };

  const parseSoma = (): number => {
    let valor = parseProduto();
    while (true) {
      const token = atual();
      if (!token || token.tipo !== 'operador') break;
      if (token.valor !== '+' && token.valor !== '-') break;
      consumir();
      const direita = parseProduto();
      valor = token.valor === '+' ? valor + direita : valor - direita;
    }
    return valor;
  };

  const resultado = parseSoma();
  if (pos < tokens.length) throw new Error('Expressão inválida');
  if (!Number.isFinite(resultado)) throw new Error('Resultado inválido');
  return resultado;
}

export interface UnidadeConversao {
  id: string;
  nome: string;
  simbolo: string;
  fator: number;
}

export interface CategoriaConversao {
  id: string;
  nome: string;
  unidades: UnidadeConversao[];
}

export const CATEGORIAS_CONVERSAO: CategoriaConversao[] = [
  {
    id: 'comprimento',
    nome: 'Comprimento',
    unidades: [
      { id: 'mm', nome: 'Milímetro', simbolo: 'mm', fator: 0.001 },
      { id: 'cm', nome: 'Centímetro', simbolo: 'cm', fator: 0.01 },
      { id: 'm', nome: 'Metro', simbolo: 'm', fator: 1 },
      { id: 'km', nome: 'Quilômetro', simbolo: 'km', fator: 1000 },
      { id: 'pol', nome: 'Polegada', simbolo: 'pol', fator: 0.0254 },
      { id: 'pe', nome: 'Pé', simbolo: 'pé', fator: 0.3048 },
      { id: 'jarda', nome: 'Jarda', simbolo: 'jarda', fator: 0.9144 },
      { id: 'milha', nome: 'Milha', simbolo: 'mi', fator: 1609.344 },
    ],
  },
  {
    id: 'massa',
    nome: 'Massa',
    unidades: [
      { id: 'mg', nome: 'Miligrama', simbolo: 'mg', fator: 0.001 },
      { id: 'g', nome: 'Grama', simbolo: 'g', fator: 1 },
      { id: 'kg', nome: 'Quilograma', simbolo: 'kg', fator: 1000 },
      { id: 't', nome: 'Tonelada', simbolo: 't', fator: 1000000 },
      { id: 'oz', nome: 'Onça', simbolo: 'oz', fator: 28.349523125 },
      { id: 'lb', nome: 'Libra', simbolo: 'lb', fator: 453.59237 },
    ],
  },
  {
    id: 'volume',
    nome: 'Volume',
    unidades: [
      { id: 'ml', nome: 'Mililitro', simbolo: 'mL', fator: 0.001 },
      { id: 'l', nome: 'Litro', simbolo: 'L', fator: 1 },
      { id: 'm3', nome: 'Metro cúbico', simbolo: 'm³', fator: 1000 },
      { id: 'galao', nome: 'Galão (US)', simbolo: 'gal', fator: 3.785411784 },
    ],
  },
  {
    id: 'area',
    nome: 'Área',
    unidades: [
      { id: 'mm2', nome: 'Milímetro quadrado', simbolo: 'mm²', fator: 0.000001 },
      { id: 'cm2', nome: 'Centímetro quadrado', simbolo: 'cm²', fator: 0.0001 },
      { id: 'm2', nome: 'Metro quadrado', simbolo: 'm²', fator: 1 },
      { id: 'km2', nome: 'Quilômetro quadrado', simbolo: 'km²', fator: 1000000 },
      { id: 'ha', nome: 'Hectare', simbolo: 'ha', fator: 10000 },
      { id: 'acre', nome: 'Acre', simbolo: 'acre', fator: 4046.8564224 },
    ],
  },
  {
    id: 'tempo',
    nome: 'Tempo',
    unidades: [
      { id: 's', nome: 'Segundo', simbolo: 's', fator: 1 },
      { id: 'min', nome: 'Minuto', simbolo: 'min', fator: 60 },
      { id: 'h', nome: 'Hora', simbolo: 'h', fator: 3600 },
      { id: 'dia', nome: 'Dia', simbolo: 'dia', fator: 86400 },
      { id: 'semana', nome: 'Semana', simbolo: 'sem', fator: 604800 },
    ],
  },
  {
    id: 'dados',
    nome: 'Dados',
    unidades: [
      { id: 'b', nome: 'Byte', simbolo: 'B', fator: 1 },
      { id: 'kb', nome: 'Kilobyte', simbolo: 'KB', fator: 1024 },
      { id: 'mb', nome: 'Megabyte', simbolo: 'MB', fator: 1048576 },
      { id: 'gb', nome: 'Gigabyte', simbolo: 'GB', fator: 1073741824 },
      { id: 'tb', nome: 'Terabyte', simbolo: 'TB', fator: 1099511627776 },
    ],
  },
  {
    id: 'temperatura',
    nome: 'Temperatura',
    unidades: [
      { id: 'c', nome: 'Celsius', simbolo: '°C', fator: 1 },
      { id: 'f', nome: 'Fahrenheit', simbolo: '°F', fator: 1 },
      { id: 'k', nome: 'Kelvin', simbolo: 'K', fator: 1 },
    ],
  },
];

function temperaturaParaCelsius(valor: number, unidade: string): number {
  if (unidade === 'f') return ((valor - 32) * 5) / 9;
  if (unidade === 'k') return valor - 273.15;
  return valor;
}

function celsiusParaTemperatura(valor: number, unidade: string): number {
  if (unidade === 'f') return (valor * 9) / 5 + 32;
  if (unidade === 'k') return valor + 273.15;
  return valor;
}

export function converterValor(
  categoriaId: string,
  origemId: string,
  destinoId: string,
  valor: number
): number | null {
  const categoria = CATEGORIAS_CONVERSAO.find((c) => c.id === categoriaId);
  if (!categoria) return null;

  if (categoria.id === 'temperatura') {
    if (!categoria.unidades.some((u) => u.id === origemId)) return null;
    if (!categoria.unidades.some((u) => u.id === destinoId)) return null;
    const celsius = temperaturaParaCelsius(valor, origemId);
    return celsiusParaTemperatura(celsius, destinoId);
  }

  const origem = categoria.unidades.find((u) => u.id === origemId);
  const destino = categoria.unidades.find((u) => u.id === destinoId);
  if (!origem || !destino) return null;
  return (valor * origem.fator) / destino.fator;
}

export type ModoAngulo = 'grau' | 'rad';

function fatorialCientifico(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new Error('Fatorial inválido');
  if (n > 170) throw new Error('Fatorial muito grande');
  let resultado = 1;
  for (let i = 2; i <= n; i += 1) resultado *= i;
  return resultado;
}

type TokenCientifico =
  | { tipo: 'numero'; valor: number }
  | { tipo: 'ident'; valor: string }
  | { tipo: 'operador'; valor: string }
  | { tipo: 'parentese'; valor: '(' | ')' };

function tokenizarCientifica(entrada: string): TokenCientifico[] {
  const texto = entrada
    .replace(/,/g, '.')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/π/g, 'pi');
  const tokens: TokenCientifico[] = [];
  let i = 0;
  while (i < texto.length) {
    const caractere = texto[i];
    if (caractere === ' ') {
      i += 1;
      continue;
    }
    if (caractere === '(' || caractere === ')') {
      tokens.push({ tipo: 'parentese', valor: caractere });
      i += 1;
      continue;
    }
    if ('+-*/^!%'.includes(caractere)) {
      tokens.push({ tipo: 'operador', valor: caractere });
      i += 1;
      continue;
    }
    if (/[0-9.]/.test(caractere)) {
      let numero = '';
      while (i < texto.length && /[0-9.]/.test(texto[i])) {
        numero += texto[i];
        i += 1;
      }
      if (numero === '.' || (numero.match(/\./g) ?? []).length > 1) {
        throw new Error('Número inválido');
      }
      tokens.push({ tipo: 'numero', valor: Number(numero) });
      continue;
    }
    if (/[a-zA-Z]/.test(caractere)) {
      let identificador = '';
      while (i < texto.length && /[a-zA-Z]/.test(texto[i])) {
        identificador += texto[i];
        i += 1;
      }
      tokens.push({ tipo: 'ident', valor: identificador.toLowerCase() });
      continue;
    }
    throw new Error('Caractere inválido');
  }
  return tokens;
}

export function avaliarExpressaoCientifica(
  expressao: string,
  modoAngulo: ModoAngulo = 'grau'
): number {
  const tokens = tokenizarCientifica(expressao);
  if (tokens.length === 0) throw new Error('Expressão vazia');

  let pos = 0;
  const atual = (): TokenCientifico | undefined => tokens[pos];
  const consumir = (): TokenCientifico => tokens[pos++];

  const paraRad = (valor: number) => (modoAngulo === 'grau' ? (valor * Math.PI) / 180 : valor);
  const deRad = (valor: number) => (modoAngulo === 'grau' ? (valor * 180) / Math.PI : valor);

  const funcoes: Record<string, (valor: number) => number> = {
    sin: (x) => Math.sin(paraRad(x)),
    cos: (x) => Math.cos(paraRad(x)),
    tan: (x) => Math.tan(paraRad(x)),
    asin: (x) => deRad(Math.asin(x)),
    acos: (x) => deRad(Math.acos(x)),
    atan: (x) => deRad(Math.atan(x)),
    log: (x) => Math.log10(x),
    ln: (x) => Math.log(x),
    sqrt: (x) => Math.sqrt(x),
    raiz: (x) => Math.sqrt(x),
    cbrt: (x) => Math.cbrt(x),
    abs: (x) => Math.abs(x),
    exp: (x) => Math.exp(x),
  };

  const parseUnario = (): number => {
    const token = atual();
    if (token && token.tipo === 'operador' && token.valor === '-') {
      consumir();
      return -parseUnario();
    }
    if (token && token.tipo === 'operador' && token.valor === '+') {
      consumir();
      return parseUnario();
    }
    return parseFator();
  };

  const parseFator = (): number => {
    let base = parsePosfixo();
    const token = atual();
    if (token && token.tipo === 'operador' && token.valor === '^') {
      consumir();
      const expoente = parseUnario();
      base = Math.pow(base, expoente);
    }
    return base;
  };

  const parsePosfixo = (): number => {
    let valor = parsePrimario();
    while (true) {
      const token = atual();
      if (!token || token.tipo !== 'operador') break;
      if (token.valor === '!') {
        consumir();
        valor = fatorialCientifico(valor);
      } else if (token.valor === '%') {
        consumir();
        valor /= 100;
      } else {
        break;
      }
    }
    return valor;
  };

  const parsePrimario = (): number => {
    const token = atual();
    if (!token) throw new Error('Expressão incompleta');
    if (token.tipo === 'numero') {
      consumir();
      return token.valor;
    }
    if (token.tipo === 'parentese' && token.valor === '(') {
      consumir();
      const valor = parseSoma();
      const fecha = atual();
      if (!fecha || fecha.tipo !== 'parentese' || fecha.valor !== ')') {
        throw new Error('Parênteses não fechados');
      }
      consumir();
      return valor;
    }
    if (token.tipo === 'ident') {
      const nome = token.valor;
      if (nome === 'pi') {
        consumir();
        return Math.PI;
      }
      if (nome === 'e') {
        consumir();
        return Math.E;
      }
      const funcao = funcoes[nome];
      if (funcao) {
        consumir();
        const abre = atual();
        if (!abre || abre.tipo !== 'parentese' || abre.valor !== '(') {
          throw new Error(`Use ${nome}(...)`);
        }
        consumir();
        const argumento = parseSoma();
        const fecha = atual();
        if (!fecha || fecha.tipo !== 'parentese' || fecha.valor !== ')') {
          throw new Error('Parênteses não fechados');
        }
        consumir();
        return funcao(argumento);
      }
      throw new Error(`Função desconhecida: ${nome}`);
    }
    throw new Error('Expressão inválida');
  };

  const parseProduto = (): number => {
    let valor = parseUnario();
    while (true) {
      const token = atual();
      if (!token) break;
      if (token.tipo === 'operador' && (token.valor === '*' || token.valor === '/')) {
        consumir();
        const direita = parseUnario();
        if (token.valor === '/') {
          if (direita === 0) throw new Error('Divisão por zero');
          valor /= direita;
        } else {
          valor *= direita;
        }
        continue;
      }
      if (token.tipo === 'ident' || (token.tipo === 'parentese' && token.valor === '(')) {
        valor *= parseUnario();
        continue;
      }
      break;
    }
    return valor;
  };

  const parseSoma = (): number => {
    let valor = parseProduto();
    while (true) {
      const token = atual();
      if (!token || token.tipo !== 'operador') break;
      if (token.valor !== '+' && token.valor !== '-') break;
      consumir();
      const direita = parseProduto();
      valor = token.valor === '+' ? valor + direita : valor - direita;
    }
    return valor;
  };

  const resultado = parseSoma();
  if (pos < tokens.length) throw new Error('Expressão inválida');
  if (!Number.isFinite(resultado)) throw new Error('Resultado inválido');
  return resultado;
}

export function formatarNumeroCientifico(valor: number): string {
  if (!Number.isFinite(valor)) return 'Erro';
  if (valor === 0) return '0';
  const absoluto = Math.abs(valor);
  if (absoluto >= 1e12 || absoluto < 1e-9) {
    return valor.toExponential(8).replace('.', ',');
  }
  return formatarNumero(valor, 10);
}
