import { describe, it, expect } from 'vitest';
import {
  avaliarExpressaoCientifica,
  formatarNumeroCientifico,
} from '@/lib/calculadora';
import {
  calcularProgramador,
  formatarNaBase,
  paraAssinado,
  paraNumeroSeguro,
  parseNaBase,
} from '@/lib/programador';
import {
  adicionarItem,
  agruparPorDia,
  criarItem,
  diaLocal,
  removerDia,
  removerItem,
  type ItemHistorico,
} from '@/lib/calculadoraHistorico';

describe('avaliarExpressaoCientifica', () => {
  it('deve respeitar precedência e parênteses', () => {
    expect(avaliarExpressaoCientifica('2+3*4')).toBe(14);
    expect(avaliarExpressaoCientifica('(2+3)*4')).toBe(20);
  });

  it('deve calcular potência com associatividade à direita', () => {
    expect(avaliarExpressaoCientifica('2^3')).toBe(8);
    expect(avaliarExpressaoCientifica('2^3^2')).toBe(512);
  });

  it('deve calcular funções trigonométricas em graus por padrão', () => {
    expect(avaliarExpressaoCientifica('sin(30)')).toBeCloseTo(0.5);
    expect(avaliarExpressaoCientifica('cos(60)')).toBeCloseTo(0.5);
  });

  it('deve calcular funções trigonométricas em radianos', () => {
    expect(avaliarExpressaoCientifica('sin(pi/2)', 'rad')).toBeCloseTo(1);
  });

  it('deve calcular raiz, logaritmo e fatorial', () => {
    expect(avaliarExpressaoCientifica('sqrt(9)')).toBe(3);
    expect(avaliarExpressaoCientifica('log(100)')).toBeCloseTo(2);
    expect(avaliarExpressaoCientifica('5!')).toBe(120);
  });

  it('deve tratar % como divisão por 100 e aceitar o cálculo explícito', () => {
    expect(avaliarExpressaoCientifica('10*5%')).toBeCloseTo(0.5);
    expect(avaliarExpressaoCientifica('10+5%')).toBeCloseTo(10.05);
    expect(avaliarExpressaoCientifica('10-5%')).toBeCloseTo(9.95);
    expect(avaliarExpressaoCientifica('10*(1+5/100)')).toBeCloseTo(10.5);
    expect(avaliarExpressaoCientifica('10*(1-5/100)')).toBeCloseTo(9.5);
    expect(avaliarExpressaoCientifica('10+10*5/100')).toBeCloseTo(10.5);
  });

  it('deve aceitar constantes e multiplicação implícita', () => {
    expect(avaliarExpressaoCientifica('pi')).toBeCloseTo(Math.PI);
    expect(avaliarExpressaoCientifica('2pi')).toBeCloseTo(2 * Math.PI);
  });

  it('deve aceitar vírgula como decimal', () => {
    expect(avaliarExpressaoCientifica('1,5+1')).toBeCloseTo(2.5);
  });

  it('deve lançar erro em expressões inválidas', () => {
    expect(() => avaliarExpressaoCientifica('1+')).toThrow();
    expect(() => avaliarExpressaoCientifica('sqrt(-1)')).toThrow();
    expect(() => avaliarExpressaoCientifica('1/0')).toThrow();
  });
});

describe('formatarNumeroCientifico', () => {
  it('deve arredondar artefatos de ponto flutuante', () => {
    expect(formatarNumeroCientifico(0.1 + 0.2)).toBe('0,3');
  });

  it('deve usar notação exponencial para valores muito grandes', () => {
    expect(formatarNumeroCientifico(1e15)).toContain('e');
  });
});

describe('calculadora programador', () => {
  it('deve converter entre bases', () => {
    expect(parseNaBase('FF', 16)).toBe(255n);
    expect(parseNaBase('1010', 2)).toBe(10n);
    expect(formatarNaBase(255n, 16, 8)).toBe('FF');
    expect(formatarNaBase(255n, 2, 8)).toBe('1111 1111');
    expect(formatarNaBase(255n, 10, 8)).toBe('-1');
  });

  it('deve aplicar operações bit a bit', () => {
    expect(calcularProgramador(10n, 12n, 'AND', 8)).toBe(8n);
    expect(calcularProgramador(10n, 12n, 'OR', 8)).toBe(14n);
    expect(calcularProgramador(10n, 12n, 'XOR', 8)).toBe(6n);
    expect(calcularProgramador(0n, null, 'NOT', 8)).toBe(255n);
    expect(calcularProgramador(1n, 3n, 'LSH', 8)).toBe(8n);
    expect(calcularProgramador(8n, 2n, 'RSH', 8)).toBe(2n);
  });

  it('deve respeitar o tamanho da palavra', () => {
    expect(calcularProgramador(255n, 1n, '+', 8)).toBe(0n);
    expect(paraAssinado(255n, 8)).toBe(-1n);
  });

  it('deve lançar erro em divisão por zero', () => {
    expect(() => calcularProgramador(1n, 0n, '/', 8)).toThrow();
  });

  it('deve converter para número apenas quando seguro', () => {
    expect(paraNumeroSeguro(42n)).toBe(42);
    expect(paraNumeroSeguro(2n ** 60n)).toBeNull();
  });
});

function item(
  tipo: ItemHistorico['tipo'],
  expressao: string,
  resultado: string,
  data: Date
): ItemHistorico {
  return criarItem(tipo, expressao, resultado, data);
}

describe('historico da calculadora', () => {
  const agora = new Date(2026, 11, 1, 12, 0, 0);
  const hoje = item('padrao', '2+2', '4', new Date(2026, 11, 1, 10, 0, 0));
  const ontem = item('cientifica', 'sin(30)', '0,5', new Date(2026, 10, 30, 9, 0, 0));
  const antigo = item('programador', 'FF AND 0F', '0F', new Date(2026, 10, 28, 8, 0, 0));

  it('deve adicionar no início da lista', () => {
    const lista = adicionarItem([ontem], hoje);
    expect(lista[0]).toBe(hoje);
    expect(lista[1]).toBe(ontem);
  });

  it('deve agrupar por dia com rótulos Hoje e Ontem', () => {
    const grupos = agruparPorDia([hoje, ontem, antigo], agora);
    expect(grupos.map((g) => g.label)).toEqual(['Hoje', 'Ontem', '28/11/2026']);
    expect(grupos[0].itens[0]).toBe(hoje);
  });

  it('deve remover item e dia', () => {
    expect(removerItem([hoje, ontem], hoje.id)).toEqual([ontem]);
    const diaOntem = diaLocal(ontem.criadoEm);
    expect(removerDia([hoje, ontem], diaOntem)).toEqual([hoje]);
  });
});
