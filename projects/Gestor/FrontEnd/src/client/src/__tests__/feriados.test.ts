import { describe, it, expect } from 'vitest';
import { feriadosDoMes, getFeriadosBrasil } from '@/lib/feriados';

describe('feriados nacionais', () => {
  it('lista os feriados de 2026 em ordem, com nome e descricao', () => {
    const feriados = getFeriadosBrasil(2026);
    const datas = feriados.map((f) => f.date);
    expect(datas).toContain('2026-04-03');
    expect(datas).toContain('2026-06-04');
    expect(datas).toContain('2026-11-20');
    expect(feriados.every((f) => f.nome.length > 0 && f.descricao.length > 0)).toBe(true);
    expect(datas).toEqual([...datas].sort());
  });

  it('filtra os feriados do mes', () => {
    const dezembro = feriadosDoMes(2026, 12);
    expect(dezembro).toHaveLength(1);
    expect(dezembro[0].nome).toBe('Natal');
  });
});
