export type BaseProgramador = 2 | 8 | 10 | 16;

export type OperadorProgramador =
  | '+'
  | '-'
  | '*'
  | '/'
  | 'AND'
  | 'OR'
  | 'XOR'
  | 'NOT'
  | 'LSH'
  | 'RSH';

export const TAMANHOS_PROGRAMADOR = [
  { id: 'QWORD', bits: 64 },
  { id: 'DWORD', bits: 32 },
  { id: 'WORD', bits: 16 },
  { id: 'BYTE', bits: 8 },
] as const;

export type TamanhoProgramador = (typeof TAMANHOS_PROGRAMADOR)[number]['id'];

export const BASES_PROGRAMADOR: { id: BaseProgramador; label: string }[] = [
  { id: 16, label: 'HEX' },
  { id: 10, label: 'DEC' },
  { id: 8, label: 'OCT' },
  { id: 2, label: 'BIN' },
];

export function mascara(valor: bigint, bits: number): bigint {
  const modulo = 1n << BigInt(bits);
  return ((valor % modulo) + modulo) % modulo;
}

export function paraAssinado(valor: bigint, bits: number): bigint {
  const mascarado = mascara(valor, bits);
  const limite = 1n << BigInt(bits - 1);
  return mascarado >= limite ? mascarado - (1n << BigInt(bits)) : mascarado;
}

export function formatarNaBase(valor: bigint, base: BaseProgramador, bits: number): string {
  const mascarado = mascara(valor, bits);
  if (base === 10) return paraAssinado(mascarado, bits).toString(10);
  if (base === 16) return mascarado.toString(16).toUpperCase();
  if (base === 8) return mascarado.toString(8);
  const binario = mascarado.toString(2).padStart(bits, '0');
  return binario.replace(/(.{4})(?=.)/g, '$1 ');
}

export function digitoValido(digito: string, base: BaseProgramador): boolean {
  if (!digito) return false;
  const d = digito.toUpperCase();
  if (base === 16) return /^[0-9A-F]$/.test(d);
  if (base === 10) return /^[0-9]$/.test(d);
  if (base === 8) return /^[0-7]$/.test(d);
  return /^[01]$/.test(d);
}

export function parseNaBase(texto: string, base: BaseProgramador): bigint | null {
  const limpo = texto.trim().replace(/\s+/g, '');
  if (!limpo) return null;
  if (base === 10) {
    if (!/^-?\d+$/.test(limpo)) return null;
    try {
      return BigInt(limpo);
    } catch {
      return null;
    }
  }
  const regex = base === 16 ? /^[0-9A-Fa-f]+$/ : base === 8 ? /^[0-7]+$/ : /^[01]+$/;
  if (!regex.test(limpo)) return null;
  try {
    let valor = 0n;
    const baseBig = BigInt(base);
    for (const caractere of limpo.toUpperCase()) {
      valor = valor * baseBig + BigInt(parseInt(caractere, 16));
    }
    return valor;
  } catch {
    return null;
  }
}

function limitarDeslocamento(valor: bigint, bits: number): bigint {
  if (valor < 0n) return 0n;
  if (valor > BigInt(bits)) return BigInt(bits);
  return valor;
}

export function calcularProgramador(
  a: bigint,
  b: bigint | null,
  operador: OperadorProgramador,
  bits: number
): bigint {
  const ma = mascara(a, bits);
  if (operador === 'NOT') return mascara(~ma, bits);
  if (b === null) throw new Error('Operando ausente');
  const mb = mascara(b, bits);
  switch (operador) {
    case '+':
      return mascara(ma + mb, bits);
    case '-':
      return mascara(ma - mb, bits);
    case '*':
      return mascara(ma * mb, bits);
    case '/':
      if (mb === 0n) throw new Error('Divisão por zero');
      return mascara(ma / mb, bits);
    case 'AND':
      return mascara(ma & mb, bits);
    case 'OR':
      return mascara(ma | mb, bits);
    case 'XOR':
      return mascara(ma ^ mb, bits);
    case 'LSH':
      return mascara(ma << limitarDeslocamento(mb, bits), bits);
    case 'RSH':
      return ma >> limitarDeslocamento(mb, bits);
    default:
      throw new Error('Operador inválido');
  }
}

export function simboloOperador(operador: OperadorProgramador): string {
  switch (operador) {
    case '*':
      return '×';
    case '/':
      return '÷';
    case '-':
      return '−';
    case 'LSH':
      return '<<';
    case 'RSH':
      return '>>';
    default:
      return operador;
  }
}

export function paraNumeroSeguro(valor: bigint): number | null {
  const numero = Number(valor);
  return Number.isSafeInteger(numero) ? numero : null;
}
