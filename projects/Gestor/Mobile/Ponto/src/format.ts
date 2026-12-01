export function apenasDigitos(value: string): string {
  return value.replace(/\D/g, '');
}

export function mascaraCpf(value: string): string {
  const chars = apenasDigitos(value).slice(0, 11);
  if (chars.length <= 3) return chars;
  if (chars.length <= 6) return `${chars.slice(0, 3)}.${chars.slice(3)}`;
  if (chars.length <= 9) return `${chars.slice(0, 3)}.${chars.slice(3, 6)}.${chars.slice(6)}`;
  return `${chars.slice(0, 3)}.${chars.slice(3, 6)}.${chars.slice(6, 9)}-${chars.slice(9, 11)}`;
}

export function mascaraCelular(value: string): string {
  const chars = apenasDigitos(value).slice(0, 11);
  if (chars.length <= 2) return chars;
  if (chars.length <= 6) return `(${chars.slice(0, 2)}) ${chars.slice(2)}`;
  if (chars.length <= 10) return `(${chars.slice(0, 2)}) ${chars.slice(2, 6)}-${chars.slice(6)}`;
  return `(${chars.slice(0, 2)}) ${chars.slice(2, 7)}-${chars.slice(7)}`;
}

export function mascaraCpfCnpj(value: string): string {
  const chars = value.replace(/[^0-9A-Za-z]/g, '').toUpperCase();
  const temLetra = /[A-Z]/.test(chars);
  if (!temLetra && chars.length <= 11) {
    if (chars.length <= 3) return chars;
    if (chars.length <= 6) return `${chars.slice(0, 3)}.${chars.slice(3)}`;
    if (chars.length <= 9) return `${chars.slice(0, 3)}.${chars.slice(3, 6)}.${chars.slice(6)}`;
    return `${chars.slice(0, 3)}.${chars.slice(3, 6)}.${chars.slice(6, 9)}-${chars.slice(9, 11)}`;
  }
  const limited = chars.slice(0, 14);
  if (limited.length <= 2) return limited;
  if (limited.length <= 5) return `${limited.slice(0, 2)}.${limited.slice(2)}`;
  if (limited.length <= 8) return `${limited.slice(0, 2)}.${limited.slice(2, 5)}.${limited.slice(5)}`;
  if (limited.length <= 12) return `${limited.slice(0, 2)}.${limited.slice(2, 5)}.${limited.slice(5, 8)}/${limited.slice(8)}`;
  return `${limited.slice(0, 2)}.${limited.slice(2, 5)}.${limited.slice(5, 8)}/${limited.slice(8, 12)}-${limited.slice(12, 14)}`;
}

export function formatDate(value?: string | null): string {
  if (!value) return '-';
  const onlyDate = value.slice(0, 10);
  const parts = onlyDate.split('-');
  if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString('pt-BR');
}

export function formatHora(value?: string | null): string {
  if (!value) return '--:--';
  return value.slice(0, 5);
}

export function hojeISO(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export const MESES = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

export function mesAnoLabel(ano: number, mes: number): string {
  const nome = MESES[mes - 1] ?? '';
  return `${nome}/${ano}`;
}

interface Marcacao {
  data_servico: string;
  hora_lancamento: string;
  tipo_lancamento: string;
}

export function calcularHoras(lancamentos: Marcacao[]): number {
  if (lancamentos.length === 0) return 0;

  const ordenados = [...lancamentos].sort((a, b) => {
    const d = a.data_servico.localeCompare(b.data_servico);
    if (d !== 0) return d;
    return a.hora_lancamento.localeCompare(b.hora_lancamento);
  });

  let total = 0;
  let i = 0;
  while (i < ordenados.length) {
    const dia = ordenados[i].data_servico.slice(0, 10);
    let fim = i;
    while (fim < ordenados.length && ordenados[fim].data_servico.slice(0, 10) === dia) {
      fim++;
    }

    let bloco = ordenados.slice(i, fim);
    let saidasIniciais = 0;
    while (saidasIniciais < bloco.length && bloco[saidasIniciais].tipo_lancamento === 'S') {
      saidasIniciais++;
    }
    if (saidasIniciais > 0 && saidasIniciais < bloco.length) {
      bloco = [...bloco.slice(saidasIniciais), ...bloco.slice(0, saidasIniciais)];
    }

    let entrada: number | null = null;
    for (const marcacao of bloco) {
      const minutos = minutosDoDia(marcacao.hora_lancamento);
      if (marcacao.tipo_lancamento === 'E') {
        if (entrada === null) entrada = minutos;
        continue;
      }
      if (marcacao.tipo_lancamento !== 'S' || entrada === null) continue;
      let duracao = minutos - entrada;
      if (duracao <= 0) duracao += 24 * 60;
      total += duracao;
      entrada = null;
    }

    i = fim;
  }

  return total / 60;
}

function minutosDoDia(hora: string): number {
  const [h, m] = hora.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function horasTexto(horas: number): string {
  const totalMinutos = Math.round(horas * 60);
  const h = Math.floor(totalMinutos / 60);
  const m = totalMinutos % 60;
  if (m === 0) return `${h}h`;
  return `${h}h ${String(m).padStart(2, '0')}min`;
}
