import { describe, it, expect } from 'vitest';
import {
  avaliarExpressao,
  converterValor,
  diferencaDatas,
  diferencaHoras,
  formatarDataBR,
  formatarMoeda,
  formatarNumero,
  formatarTempo,
  mascaraData,
  mascaraTempo,
  numeroParaEntrada,
  operarTempos,
  parseDataBR,
  parseHora,
  parseNumero,
  parseTempo,
  sanitizarEntradaCientifica,
  sanitizarEntradaPadrao,
  somarData,
  somarHora,
  tempoEmHoras,
  valorDoTempo,
} from '@/lib/calculadora';
import {
  montarTextoEnvio,
  type DescritorCampo,
  type ValorCalculado,
} from '@/lib/envioCalculadora';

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

describe('numeroParaEntrada', () => {
  it('deve usar vírgula decimal e remover zeros à direita', () => {
    expect(numeroParaEntrada(3.5)).toBe('3,5');
    expect(numeroParaEntrada(10)).toBe('10');
    expect(numeroParaEntrada(0.1 + 0.2)).toBe('0,3');
    expect(numeroParaEntrada(-4.25)).toBe('-4,25');
  });
});

describe('sanitizar entradas', () => {
  it('deve ignorar caracteres inválidos na calculadora padrão', () => {
    expect(sanitizarEntradaPadrao('1+2 abc#@')).toBe('1+2 ');
  });

  it('deve manter letras (funções) e ignorar símbolos na científica', () => {
    expect(sanitizarEntradaCientifica('sin(30)@#')).toBe('sin(30)');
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

describe('operações com tempos acima de 24h', () => {
  it('deve mascarar tempo com horas de mais de dois dígitos', () => {
    expect(mascaraTempo('254124')).toBe('25:41:24');
    expect(mascaraTempo('2101012')).toBe('210:10:12');
  });

  it('deve interpretar tempo acima de 24h', () => {
    expect(parseTempo('25:41:24')).toBe(92484);
    expect(parseTempo('210:10:12')).toBe(756612);
    expect(parseTempo('25:60:00')).toBeNull();
  });

  it('deve somar dois tempos', () => {
    const soma = operarTempos(parseTempo('25:41:24') as number, parseTempo('27:48:00') as number, 'somar');
    expect(formatarTempo(soma)).toBe('53:29:24');
  });

  it('deve calcular a diferença entre dois tempos', () => {
    const diferenca = operarTempos(
      parseTempo('210:10:12') as number,
      parseTempo('182:22:12') as number,
      'subtrair'
    );
    expect(formatarTempo(diferenca)).toBe('27:48:00');
  });

  it('deve formatar diferença negativa', () => {
    expect(formatarTempo(-3600)).toBe('-01:00:00');
  });

  it('deve multiplicar tempo por valor da hora', () => {
    const segundos = parseTempo('53:29:24') as number;
    expect(tempoEmHoras(segundos)).toBeCloseTo(53.49);
    const valor = valorDoTempo(segundos, 32.9) as number;
    expect(valor).toBeCloseTo(1759.821);
    expect(formatarMoeda(valor)).toContain('1.759,82');
    expect(formatarMoeda(valor)).toContain('R$');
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

describe('somarData', () => {
  it('deve somar dias', () => {
    const base = parseDataBR('01/01/2026') as Date;
    expect(formatarDataBR(somarData(base, 10, 'dias', 'somar') as Date)).toBe('11/01/2026');
  });

  it('deve subtrair meses ajustando o fim do mês', () => {
    const base = parseDataBR('31/03/2026') as Date;
    expect(formatarDataBR(somarData(base, 1, 'meses', 'subtrair') as Date)).toBe('28/02/2026');
  });

  it('deve somar anos ajustando 29 de fevereiro', () => {
    const base = parseDataBR('29/02/2024') as Date;
    expect(formatarDataBR(somarData(base, 1, 'anos', 'somar') as Date)).toBe('28/02/2025');
  });

  it('deve subtrair anos', () => {
    const base = parseDataBR('29/11/2026') as Date;
    expect(formatarDataBR(somarData(base, 34, 'anos', 'subtrair') as Date)).toBe('29/11/1992');
  });
});

describe('somarHora', () => {
  it('deve somar horas', () => {
    const base = parseHora('08:00:00') as number;
    expect(somarHora(base, 2, 'horas', 'somar')).toBe(10 * 3600);
  });

  it('deve somar minutos virando o dia', () => {
    const base = parseHora('23:30:00') as number;
    const total = somarHora(base, 45, 'minutos', 'somar') as number;
    expect(total).toBe(24 * 3600 + 15 * 60);
  });

  it('deve subtrair segundos voltando o dia', () => {
    const base = parseHora('00:00:00') as number;
    expect(somarHora(base, 1, 'segundos', 'subtrair')).toBe(-1);
  });
});

function textoEnviado(campo: DescritorCampo, valor: ValorCalculado): string {
  const resultado = montarTextoEnvio(campo, valor);
  if ('erro' in resultado) throw new Error(resultado.erro);
  return resultado.texto;
}

describe('montarTextoEnvio', () => {
  it('deve enviar número para input numérico com ponto decimal', () => {
    expect(textoEnviado({ tipo: 'numero', inputType: 'number' }, { tipo: 'numero', numero: 1234.56 })).toBe('1234.56');
  });

  it('deve preencher casas decimais de moeda', () => {
    expect(textoEnviado({ tipo: 'numero', casasDecimais: 2 }, { tipo: 'numero', numero: 10 })).toBe('10,00');
  });

  it('deve preencher casas decimais de quantidade', () => {
    expect(textoEnviado({ tipo: 'numero', casasDecimais: 4 }, { tipo: 'numero', numero: 1.5 })).toBe('1,5000');
  });

  it('deve enviar data ISO para input type=date', () => {
    const data = parseDataBR('15/03/1992') as Date;
    expect(textoEnviado({ tipo: 'data', inputType: 'date' }, { tipo: 'data', data })).toBe('1992-03-15');
  });

  it('deve enviar data brasileira para campo de texto', () => {
    const data = parseDataBR('15/03/1992') as Date;
    expect(textoEnviado({ tipo: 'texto' }, { tipo: 'data', data })).toBe('15/03/1992');
  });

  it('deve enviar mês para input type=month', () => {
    const data = parseDataBR('15/03/1992') as Date;
    expect(textoEnviado({ tipo: 'mes' }, { tipo: 'data', data })).toBe('1992-03');
  });

  it('deve enviar hora sem segundos para time padrão', () => {
    expect(textoEnviado({ tipo: 'hora', inputType: 'time' }, { tipo: 'hora', hora: '07:32:51' })).toBe('07:32');
  });

  it('deve enviar hora com segundos quando step permite', () => {
    expect(textoEnviado({ tipo: 'hora', inputType: 'time', step: '1' }, { tipo: 'hora', hora: '07:32:51' })).toBe('07:32:51');
  });

  it('deve enviar hora com segundos para máscara 00:00:00', () => {
    expect(textoEnviado({ tipo: 'hora', placeholder: '00:00:00' }, { tipo: 'hora', hora: '07:32:51' })).toBe('07:32:51');
  });

  it('deve recusar número em campo de data', () => {
    const resultado = montarTextoEnvio({ tipo: 'data' }, { tipo: 'numero', numero: 10 });
    expect('erro' in resultado && resultado.erro).toContain('data');
  });

  it('deve recusar data em campo numérico', () => {
    const data = parseDataBR('15/03/1992') as Date;
    const resultado = montarTextoEnvio({ tipo: 'numero' }, { tipo: 'data', data });
    expect('erro' in resultado && resultado.erro).toContain('número');
  });

  it('deve recusar número em campo de hora', () => {
    const resultado = montarTextoEnvio({ tipo: 'hora' }, { tipo: 'numero', numero: 10 });
    expect('erro' in resultado && resultado.erro).toContain('horário');
  });
});
