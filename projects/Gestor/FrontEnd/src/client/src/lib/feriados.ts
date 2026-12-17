export interface Feriado {
  date: string;
  nome: string;
  descricao: string;
}

function calcularPascoa(ano: number): Date {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(ano, mes, dia);
}

function formatarData(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getFeriadosBrasil(ano: number): Feriado[] {
  const pascoa = calcularPascoa(ano);
  const sextaSanta = new Date(pascoa);
  sextaSanta.setDate(pascoa.getDate() - 2);
  const corpusChristi = new Date(pascoa);
  corpusChristi.setDate(pascoa.getDate() + 60);

  const feriados: Feriado[] = [
    {
      date: `${ano}-01-01`,
      nome: 'Ano Novo',
      descricao: 'Celebra a chegada de um novo ano e a confraternização entre as pessoas; marca a renovação de metas e esperanças.',
    },
    {
      date: `${ano}-04-21`,
      nome: 'Tiradentes',
      descricao: 'Homenagem a Joaquim José da Silva Xavier, o Tiradentes, líder da Inconfidência Mineira e símbolo da luta pela independência do Brasil.',
    },
    {
      date: `${ano}-05-01`,
      nome: 'Dia do Trabalho',
      descricao: 'Homenagem aos trabalhadores e às conquistas trabalhistas, em memória às manifestações operárias de 1886 em Chicago.',
    },
    {
      date: `${ano}-09-07`,
      nome: 'Independência do Brasil',
      descricao: 'Celebra a declaração de independência do Brasil de Portugal, proclamada por D. Pedro I em 7 de setembro de 1822.',
    },
    {
      date: `${ano}-10-12`,
      nome: 'Nossa Senhora Aparecida',
      descricao: 'Homenagem à padroeira do Brasil, encontrada por pescadores em 1717 no rio Paraíba do Sul, em Aparecida (SP).',
    },
    {
      date: `${ano}-11-02`,
      nome: 'Finados',
      descricao: 'Dia de memória e oração pelos mortos, com visitas a cemitérios e homenagens aos entes queridos.',
    },
    {
      date: `${ano}-11-15`,
      nome: 'Proclamação da República',
      descricao: 'Marca a queda da monarquia e a instauração da República no Brasil em 15 de novembro de 1889, liderada pelo marechal Deodoro da Fonseca.',
    },
    {
      date: `${ano}-11-20`,
      nome: 'Dia da Consciência Negra',
      descricao: 'Homenagem a Zumbi dos Palmares e à resistência negra contra a escravidão; convida à reflexão sobre a igualdade racial.',
    },
    {
      date: `${ano}-12-25`,
      nome: 'Natal',
      descricao: 'Celebração cristã do nascimento de Jesus Cristo, marcada pela confraternização, solidariedade e reunião das famílias.',
    },
  ];

  feriados.push({
    date: formatarData(sextaSanta),
    nome: 'Sexta-feira Santa',
    descricao: 'Morte e crucificação de Jesus Cristo, uma das datas mais importantes da Semana Santa no cristianismo.',
  });
  feriados.push({
    date: formatarData(corpusChristi),
    nome: 'Corpus Christi',
    descricao: 'Celebração da presença de Cristo na Eucaristia, com procissões e tapetes coloridos nas ruas.',
  });

  return feriados.sort((a, b) => a.date.localeCompare(b.date));
}

export function feriadosDoMes(ano: number, mes: number): Feriado[] {
  const prefixo = `${ano}-${String(mes).padStart(2, '0')}-`;
  return getFeriadosBrasil(ano).filter((f) => f.date.startsWith(prefixo));
}
