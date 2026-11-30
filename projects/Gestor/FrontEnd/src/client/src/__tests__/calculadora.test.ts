import { describe, it, expect } from 'vitest';
import {
  avaliarExpressao,
  converterValor,
  diferencaDatas,
  diferencaHoras,
  formatarNumero,
  mascaraData,
  parseDataBR,
  parseHora,
  parseNumero,
} from '@/lib/calculadora';

describe('parseNumero', () => {
  it('deve aceitar vírgula como decimal', () => {
    expect(parseNumero('3,5')).toBe(3.5);
  });

  it('deve aceitar ponto como decimal quando não há vírgula', () => {
    expect(parseNumero('3.5')).toBe(3.5);
  });

  it('deve interpretar ponto como separador de milhar junto com vírgula', () => {
    expect(parseNumero('1.234,56')).toBeCloseTo(1234.56);
  });

  it('deve retornar null para entrada inválida', () => {
    expect(parseNumero('')).toBeNull();
    expect(parseNumero('abc')).toBeNull();
  });
});

describe('formatarNumero', () => {
  it('deve arredondar artefatos de ponto flutuante', () => {
    expect(formatarNumero(0.1 + 0.2)).toBe('0,3');
  });

  it('deve usar separador de milhar pt-BR', () => {
    expect(formatarNumero(12677, 0)).toBe('12.677');
  });
});

describe('avaliarExpressao', () => {
  it('deve respeitar precedência de operadores', () => {
    expect(avaliarExpressao('2+3*4')).toBe(14);
  });

  it('deve respeitar parênteses', () => {
    expect(avaliarExpressao('(2+3)*4')).toBe(20);
  });

  it('deve aceitar símbolos × e ÷', () => {
    expect(avaliarExpressao('10÷4')).toBe(2.5);
    expect(avaliarExpressao('3×3')).toBe(9);
  });

  it('deve aceitar sinal negativo', () => {
    expect(avaliarExpressao('-5+2')).toBe(-3);
  });

  it('deve lançar erro em divisão por zero', () => {
    expect(() => avaliarExpressao('1/0')).toThrow();
  });

  it('deve lançar erro em expressão inválida', () => {
    expect(() => avaliarExpressao('1+')).toThrow();
  });
});

describe('diferencaDatas', () => {
  it('deve calcular a diferença do exemplo', () => {
    const inicio = parseDataBR('15/03/1992');
    const fim = parseDataBR('29/11/2026');
    expect(inicio).not.toBeNull();
    expect(fim).not.toBeNull();
    const resultado = diferencaDatas(inicio as Date, fim as Date);
    expect(resultado.dias).toBe(12677);
    expect(resultado.meses).toBe(416);
    expect(resultado.anos).toBe(34);
    expect(resultado.real).toEqual({ anos: 34, meses: 8, dias: 14 });
  });

  it('deve funcionar na ordem inversa', () => {
    const inicio = parseDataBR('29/11/2026') as Date;
    const fim = parseDataBR('15/03/1992') as Date;
    const resultado = diferencaDatas(inicio, fim);
    expect(resultado.dias).toBe(12677);
  });
});

describe('mascaraData', () => {
  it('deve formatar enquanto digita', () => {
    expect(mascaraData('29032026')).toBe('29/03/2026');
  });
});

describe('parseDataBR', () => {
  it('deve rejeitar data inexistente', () => {
    expect(parseDataBR('31/02/2026')).toBeNull();
  });

  it('deve rejeitar formato inválido', () => {
    expect(parseDataBR('2026-01-01')).toBeNull();
  });
});

describe('diferencaHoras', () => {
  it('deve calcular a diferença do exemplo', () => {
    const inicio = parseHora('08:00:00');
    const fim = parseHora('15:32:51');
    expect(inicio).not.toBeNull();
    expect(fim).not.toBeNull();
    const resultado = diferencaHoras(inicio as number, fim as number);
    expect(resultado.real).toBe('07:32:51');
    expect(resultado.horas).toBe(7);
    expect(resultado.minutos).toBe(452);
    expect(resultado.segundos).toBe(27171);
  });

  it('deve considerar virada de dia', () => {
    const resultado = diferencaHoras(23 * 3600, 1 * 3600);
    expect(resultado.real).toBe('02:00:00');
  });
});

describe('converterValor', () => {
  it('deve converter comprimento', () => {
    expect(converterValor('comprimento', 'km', 'm', 1)).toBeCloseTo(1000);
  });

  it('deve converter massa', () => {
    expect(converterValor('massa', 'kg', 'g', 1)).toBeCloseTo(1000);
  });

  it('deve converter dados com base 1024', () => {
    expect(converterValor('dados', 'kb', 'b', 1)).toBeCloseTo(1024);
  });

  it('deve converter temperatura', () => {
    expect(converterValor('temperatura', 'c', 'f', 100)).toBeCloseTo(212);
    expect(converterValor('temperatura', 'f', 'c', 32)).toBeCloseTo(0);
  });

  it('deve retornar null para unidade desconhecida', () => {
    expect(converterValor('comprimento', 'x', 'm', 1)).toBeNull();
  });
});
