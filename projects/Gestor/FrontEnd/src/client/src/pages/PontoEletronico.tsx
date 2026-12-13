import { useCallback, useEffect, useMemo, useState } from 'react';
import { Layout } from '@/components/ui/Layout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { DataTable, createColumnHelper } from '@/components/ui/DataTable';
import { RegistroSelect } from '@/components/ui/RegistroSelect';
import { PageHeader } from '@/components/ui/PageHeader';
import { RowActions } from '@/components/ui/RowActions';
import { ShowForPermission } from '@/components/ui/ShowForPermission';
import { PontoLancamentoForm } from '@/components/forms/PontoLancamentoForm';
import { useToast } from '@/context/ToastContext';
import { ACAO } from '@/lib/permissions';
import { formatCurrency, formatDate } from '@/lib/utils';
import { carregarFiltrosPonto, competenciaAtual, formatHoras, parseHorasTexto, salvarFiltrosPonto } from '@/lib/ponto';
import type { Cliente, PontoLancamento, PontoResumo, Servico, Usuario } from '@/types';
import api from '@/lib/api';
import {
  AlertTriangle, ChevronLeft, ChevronRight, Clock, DollarSign, MapPin,
  Minus, Plus, RefreshCw, Timer, User,
} from 'lucide-react';
import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const COR_VALOR_MENOR = '#ef4444';
const COR_VALOR_IGUAL = '#3b82f6';
const COR_VALOR_MAIOR = '#10b981';

interface PontoValorDia {
  dia: string;
  horas: number;
  valor: number;
  meta: number | null;
  cor: string | null;
}

interface PontoValorTooltipProps {
  active?: boolean;
  label?: string | number;
  payload?: Array<{ payload: PontoValorDia }>;
}

function PontoValorTooltip({ active, label, payload }: PontoValorTooltipProps) {
  if (!active || !payload?.length) return null;
  const ponto = payload[0].payload;
  return (
    <div
      style={{
        background: 'var(--color-background-primary, #fff)',
        border: '1px solid var(--color-border-primary, #e5e7eb)',
        borderRadius: 8,
        fontSize: 12,
        padding: '8px 10px',
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 4 }}>Dia {label}</div>
      <div>Horas: {formatHoras(ponto.horas)}</div>
      <div>Valor: {formatCurrency(ponto.valor)}</div>
      {ponto.meta != null && <div>Meta: {formatCurrency(ponto.meta)}</div>}
    </div>
  );
}

function PontoValorDot({ cx, cy, payload }: { cx?: number; cy?: number; payload?: PontoValorDia }) {
  if (cx == null || cy == null) return <g />;
  return <circle cx={cx} cy={cy} r={3} fill={payload?.cor ?? COR_VALOR_MAIOR} />;
}

const lancamentoColumns = createColumnHelper<PontoLancamento>();
const resumoColumns = createColumnHelper<PontoResumo>();

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];
const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Marco', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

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

function getFeriadosBrasil(ano: number): { date: string; nome: string }[] {
  const pascoa = calcularPascoa(ano);
  const sextaSanta = new Date(pascoa);
  sextaSanta.setDate(pascoa.getDate() - 2);
  const corpusChristi = new Date(pascoa);
  corpusChristi.setDate(pascoa.getDate() + 60);

  const feriados = [
    { date: `${ano}-01-01`, nome: 'Ano Novo' },
    { date: `${ano}-04-21`, nome: 'Tiradentes' },
    { date: `${ano}-05-01`, nome: 'Dia do Trabalho' },
    { date: `${ano}-09-07`, nome: 'Independencia' },
    { date: `${ano}-10-12`, nome: 'N.S. Aparecida' },
    { date: `${ano}-11-02`, nome: 'Finados' },
    { date: `${ano}-11-15`, nome: 'Proclamacao Republica' },
    { date: `${ano}-12-25`, nome: 'Natal' },
  ];

  const formatar = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  feriados.push({ date: formatar(sextaSanta), nome: 'Sexta-feira Santa' });
  feriados.push({ date: formatar(corpusChristi), nome: 'Corpus Christi' });

  return feriados;
}

function calcularHorasPorDia(lancamentos: PontoLancamento[]): Record<string, { horas: number; valor: number }> {
  const mapa: Record<string, { horas: number; valor: number }> = {};
  const grupos = new Map<string, PontoLancamento[]>();

  for (const l of lancamentos) {
    const data = l.dataServico.split('T')[0];
    const chave = `${data}|${l.usuarioId}|${l.clienteId}|${l.servicoId}`;
    if (!grupos.has(chave)) grupos.set(chave, []);
    grupos.get(chave)!.push(l);
  }

  for (const [chave, lista] of grupos) {
    const data = chave.split('|')[0];
    const ordenados = [...lista].sort(
      (a, b) => a.horaLancamento.localeCompare(b.horaLancamento) || (a.id ?? 0) - (b.id ?? 0),
    );

    let saidasIniciais = 0;
    while (saidasIniciais < ordenados.length && ordenados[saidasIniciais].tipoLancamento === 'S') {
      saidasIniciais++;
    }
    const bloco = saidasIniciais > 0 && saidasIniciais < ordenados.length
      ? [...ordenados.slice(saidasIniciais), ...ordenados.slice(0, saidasIniciais)]
      : ordenados;

    let entrada: PontoLancamento | null = null;
    for (const l of bloco) {
      if (l.tipoLancamento === 'E') {
        if (!entrada) entrada = l;
        continue;
      }
      if (!entrada) continue;
      const [hE, mE] = entrada.horaLancamento.split(':').map(Number);
      const [hS, mS] = l.horaLancamento.split(':').map(Number);
      let minutos = hS * 60 + mS - (hE * 60 + mE);
      if (minutos <= 0) minutos += 1440;
      const horas = minutos / 60;
      if (!mapa[data]) mapa[data] = { horas: 0, valor: 0 };
      mapa[data].horas += horas;
      mapa[data].valor += horas * (entrada.valorHora || 0);
      entrada = null;
    }
  }

  return mapa;
}

export function PontoEletronico() {
  const salvo = useMemo(() => carregarFiltrosPonto('marcacoes'), []);
  const [competencia, setCompetencia] = useState(salvo.competencia ?? competenciaAtual());
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [filtroUsuarioId, setFiltroUsuarioId] = useState<number | undefined>(salvo.usuarioId);
  const [filtroClienteId, setFiltroClienteId] = useState<number | undefined>(salvo.clienteId);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [fotoVisualizada, setFotoVisualizada] = useState<PontoLancamento | null>(null);
  const [lancamentos, setLancamentos] = useState<PontoLancamento[]>([]);
  const [resumo, setResumo] = useState<PontoResumo[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PontoLancamento | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    Promise.all([api.get('/usuarios'), api.get('/clientes')])
      .then(([u, c]) => {
        setUsuarios(u.data as Usuario[]);
        setClientes(c.data as Cliente[]);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    salvarFiltrosPonto('marcacoes', {
      competencia,
      usuarioId: filtroUsuarioId,
      clienteId: filtroClienteId,
    });
  }, [competencia, filtroUsuarioId, filtroClienteId]);

  useEffect(() => {
    setSelectedDay(null);
  }, [competencia]);

  const carregar = useCallback(async (silent = false) => {
    const [ano, mes] = competencia.split('-').map(Number);
    const params: Record<string, number> = { ano, mes };
    if (filtroUsuarioId) params.usuario_id = filtroUsuarioId;
    if (filtroClienteId) params.cliente_id = filtroClienteId;

    if (silent) setRefreshing(true);
    else setLoading(true);

    try {
      const [lancRes, resumoRes] = await Promise.all([
        api.get('/ponto-eletronico/lancamentos', { params }),
        api.get('/ponto-eletronico/resumo', { params }),
      ]);
      setLancamentos(Array.isArray(lancRes.data) ? lancRes.data as PontoLancamento[] : []);
      setResumo(Array.isArray(resumoRes.data) ? resumoRes.data as PontoResumo[] : []);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao carregar o ponto eletronico';
      if (!silent) addToast('error', msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [competencia, filtroUsuarioId, filtroClienteId, addToast]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const totais = useMemo(() => {
    return resumo.reduce((acc, item) => ({
      base: acc.base + (item.horasBase || 0),
      trabalhadas: acc.trabalhadas + (item.horasTrabalhadas || 0),
      abatidas: acc.abatidas + (item.horasAbatidas || 0),
      excedentes: acc.excedentes + (item.deltaHoras || 0),
      valor: acc.valor + (item.deltaHoras || 0) * (item.valorHora || 0),
    }), { base: 0, trabalhadas: 0, abatidas: 0, excedentes: 0, valor: 0 });
  }, [resumo]);

  const horasPorDia = useMemo(() => calcularHorasPorDia(lancamentos), [lancamentos]);

  const calendarDate = useMemo(() => {
    const [y, m] = competencia.split('-').map(Number);
    return new Date(y, m - 1, 1);
  }, [competencia]);

  const feriados = useMemo(() => getFeriadosBrasil(calendarDate.getFullYear()), [calendarDate]);
  const feriadosMap = useMemo(() => new Map(feriados.map((f) => [f.date, f.nome])), [feriados]);

  const calendarDays = useMemo(() => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const lastDay = new Date(year, month + 1, 0);
    const startPad = new Date(year, month, 1).getDay();
    const days: { day: number; date: string; horas?: { horas: number; valor: number }; isWeekend?: boolean; isSunday?: boolean; isFeriado?: boolean; nomeFeriado?: string }[] = [];

    for (let i = 0; i < startPad; i++) {
      days.push({ day: 0, date: '' });
    }
    for (let d = 1; d <= lastDay.getDate(); d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayOfWeek = new Date(year, month, d).getDay();
      const nomeFeriado = feriadosMap.get(dateStr);
      days.push({
        day: d,
        date: dateStr,
        horas: horasPorDia[dateStr],
        isWeekend: dayOfWeek === 0 || dayOfWeek === 6,
        isSunday: dayOfWeek === 0,
        isFeriado: !!nomeFeriado,
        nomeFeriado,
      });
    }
    return days;
  }, [calendarDate, horasPorDia, feriadosMap]);

  const dadosDiarios = useMemo(() => {
    return Object.entries(horasPorDia)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, data]) => ({
        dia: date.split('-')[2],
        horas: data.horas,
        valor: data.valor,
      }));
  }, [horasPorDia]);

  // Meta diaria em valor: horas diarias do cliente x valor medio da hora no periodo.
  // So e calculada quando um cliente especifico esta selecionado e possui horas_diarias.
  const metaDiaria = useMemo(() => {
    const cliente = clientes.find((c) => (c.id ?? c.codigo) === filtroClienteId);
    const horasDiarias = cliente?.horas_diarias ? parseHorasTexto(cliente.horas_diarias) : 0;
    if (horasDiarias <= 0) return null;
    const totalHoras = dadosDiarios.reduce((acc, d) => acc + d.horas, 0);
    if (totalHoras <= 0) return null;
    const totalValor = dadosDiarios.reduce((acc, d) => acc + d.valor, 0);
    const taxaHora = totalValor / totalHoras;
    if (taxaHora <= 0) return null;
    return horasDiarias * taxaHora;
  }, [clientes, filtroClienteId, dadosDiarios]);

  const chartData = useMemo(() => {
    const pontos = dadosDiarios.map((d) => {
      let cor: string | null = null;
      if (metaDiaria != null) {
        const diff = d.valor - metaDiaria;
        if (Math.abs(diff) <= 0.01) cor = COR_VALOR_IGUAL;
        else if (diff < 0) cor = COR_VALOR_MENOR;
        else cor = COR_VALOR_MAIOR;
      }
      return {
        ...d,
        meta: metaDiaria,
        cor,
        valorMenor: null as number | null,
        valorIgual: null as number | null,
        valorMaior: null as number | null,
      };
    });

    // Cada segmento (dia i -> dia i+1) recebe a cor do dia de origem.
    // Os pontos compartilhados aparecem em mais de uma serie apenas como extremidade.
    for (let i = 0; i < pontos.length - 1; i++) {
      const atual = pontos[i];
      const proximo = pontos[i + 1];
      if (atual.cor === COR_VALOR_MENOR) {
        atual.valorMenor = atual.valor;
        proximo.valorMenor = proximo.valor;
      } else if (atual.cor === COR_VALOR_IGUAL) {
        atual.valorIgual = atual.valor;
        proximo.valorIgual = proximo.valor;
      } else if (atual.cor === COR_VALOR_MAIOR) {
        atual.valorMaior = atual.valor;
        proximo.valorMaior = proximo.valor;
      }
    }

    return pontos;
  }, [dadosDiarios, metaDiaria]);

  const lancamentosFiltrados = useMemo(
    () => (selectedDay ? lancamentos.filter((l) => l.dataServico.split('T')[0] === selectedDay) : lancamentos),
    [lancamentos, selectedDay],
  );

  const prevMonth = () => {
    const [y, m] = competencia.split('-').map(Number);
    const nova = new Date(y, m - 2, 1);
    setCompetencia(`${nova.getFullYear()}-${String(nova.getMonth() + 1).padStart(2, '0')}`);
  };

  const nextMonth = () => {
    const [y, m] = competencia.split('-').map(Number);
    const nova = new Date(y, m, 1);
    setCompetencia(`${nova.getFullYear()}-${String(nova.getMonth() + 1).padStart(2, '0')}`);
  };

  const handleDayClick = (date: string) => {
    if (!date) return;
    setSelectedDay((prev) => (prev === date ? null : date));
  };

  const handleEdit = (item: PontoLancamento) => {
    const id = item.id ?? item.codigo;
    if (!id) return;
    setEditing(item);
    setEditingId(id);
    setModalOpen(true);
  };

  const handleSubmit = async (data: PontoLancamento) => {
    const isEdit = !!editingId;
    try {
      await api.post('/ponto-eletronico/lancamentos', data);
      setModalOpen(false);
      setEditing(null);
      setEditingId(null);
      await carregar(true);
      addToast('success', isEdit ? 'Marcacao atualizada com sucesso' : 'Marcacao cadastrada com sucesso');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao salvar marcacao';
      addToast('error', msg);
    }
  };

  const handleDelete = async () => {
    if (confirmDelete === null) return;
    setDeleting(true);
    try {
      await api.delete('/ponto-eletronico/lancamentos', { params: { id: confirmDelete } });
      setConfirmDelete(null);
      await carregar(true);
      addToast('success', 'Marcacao excluida com sucesso');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao excluir marcacao';
      addToast('error', msg);
    } finally {
      setDeleting(false);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditing(null);
    setEditingId(null);
  };

  const columns = [
    lancamentoColumns.accessor('dataServico', {
      header: 'Data',
      cell: (info) => formatDate(info.getValue()),
      enableSorting: true,
    }),
    lancamentoColumns.accessor('horaLancamento', {
      header: 'Hora',
      enableSorting: true,
    }),
    lancamentoColumns.accessor('tipoLancamento', {
      header: 'Tipo',
      cell: (info) => (
        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
          info.getValue() === 'E'
            ? 'bg-green-500/10 text-green-600'
            : 'bg-orange-500/10 text-orange-600'
        }`}>
          {info.getValue() === 'E' ? 'Entrada' : 'Saida'}
        </span>
      ),
      enableSorting: true,
    }),
    lancamentoColumns.accessor('usuarioNome', {
      header: 'Usuario',
      cell: (info) => info.getValue() || '-',
      enableSorting: true,
    }),
    lancamentoColumns.accessor('clienteNome', {
      header: 'Cliente',
      cell: (info) => info.getValue() || '-',
      enableSorting: true,
    }),
    lancamentoColumns.accessor('servicoNome', {
      header: 'Servico',
      cell: (info) => info.getValue() || '-',
      enableSorting: true,
    }),
    lancamentoColumns.display({
      id: 'local',
      header: 'Local',
      enableColumnFilter: false,
      cell: ({ row }) => {
        const { latitude, longitude } = row.original;
        if (latitude == null || longitude == null) return <span className="text-text-muted">-</span>;
        return (
          <a
            href={`https://www.google.com/maps?q=${latitude},${longitude}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-accent-primary hover:underline"
            title={`${latitude}, ${longitude}`}
          >
            <MapPin size={14} /> Mapa
          </a>
        );
      },
    }),
    lancamentoColumns.display({
      id: 'foto',
      header: 'Foto',
      enableColumnFilter: false,
      cell: ({ row }) => (
        row.original.foto ? (
          <button type="button" onClick={() => setFotoVisualizada(row.original)} title="Ver foto">
            <img src={row.original.foto} alt="Foto" className="w-8 h-8 rounded object-cover border border-border-subtle" />
          </button>
        ) : (
          <span className="text-text-muted">-</span>
        )
      ),
    }),
    lancamentoColumns.accessor('observacoes', {
      header: 'Observacoes',
      cell: (info) => info.getValue() || '-',
    }),
    lancamentoColumns.display({
      id: 'acoes',
      header: '',
      enableColumnFilter: false,
      enableSorting: false,
      size: 60,
      cell: ({ row }) => (
        <div className="flex justify-end">
          <RowActions
            rota="/ponto-eletronico"
            onEdit={() => handleEdit(row.original)}
            onDelete={() => setConfirmDelete(row.original.id ?? row.original.codigo ?? null)}
          />
        </div>
      ),
    }),
  ];

  const columnsResumo = [
    resumoColumns.accessor('usuarioNome', {
      header: 'Usuario',
      cell: (info) => info.getValue() || '-',
      enableSorting: true,
    }),
    resumoColumns.accessor('clienteNome', {
      header: 'Cliente',
      cell: (info) => info.getValue() || '-',
      enableSorting: true,
    }),
    resumoColumns.accessor('servicoNome', {
      header: 'Servico',
      cell: (info) => info.getValue() || '-',
      enableSorting: true,
    }),
    resumoColumns.accessor('horasBase', {
      header: 'Base',
      cell: (info) => formatHoras(Number(info.getValue())),
      meta: { align: 'right' } as Record<string, string>,
      enableSorting: true,
    }),
    resumoColumns.accessor('horasTrabalhadas', {
      header: 'Trabalhadas',
      cell: (info) => formatHoras(Number(info.getValue())),
      meta: { align: 'right' } as Record<string, string>,
      enableSorting: true,
    }),
    resumoColumns.accessor('horasAbatidas', {
      header: 'Abatidas',
      cell: (info) => formatHoras(Number(info.getValue())),
      meta: { align: 'right' } as Record<string, string>,
      enableSorting: true,
    }),
    resumoColumns.accessor('deltaHoras', {
      header: 'Excedente',
      cell: (info) => (
        <span className={Number(info.getValue()) > 0 ? 'font-semibold text-accent-red' : ''}>
          {formatHoras(Number(info.getValue()))}
        </span>
      ),
      meta: { align: 'right' } as Record<string, string>,
      enableSorting: true,
    }),
    resumoColumns.display({
      id: 'valor',
      header: 'Valor Acumulado',
      cell: ({ row }) => formatCurrency((row.original.deltaHoras || 0) * (row.original.valorHora || 0)),
      meta: { align: 'right' } as Record<string, string>,
    }),
  ];

  return (
    <Layout>
      <PageHeader title="Ponto Eletrônico" subtitle="Marcacoes de entrada e saida com fechamento mensal">
        <input
          type="month"
          value={competencia}
          onChange={(e) => setCompetencia(e.target.value)}
          className="h-9 rounded-lg border border-border-primary bg-background-primary px-3 text-sm text-text-primary"
        />
        <RegistroSelect<number>
          value={filtroUsuarioId ?? null}
          onChange={(v) => setFiltroUsuarioId(v)}
          onClear={() => setFiltroUsuarioId(undefined)}
          options={usuarios.map((u) => ({ value: (u.id ?? u.codigo)!, label: u.nome }))}
          title="Filtro por Usuario"
          placeholder="Todos os usuarios"
        />
        <RegistroSelect<number>
          value={filtroClienteId ?? null}
          onChange={(v) => setFiltroClienteId(v)}
          onClear={() => setFiltroClienteId(undefined)}
          options={clientes.map((c) => ({ value: (c.id ?? c.codigo)!, label: c.nome }))}
          title="Filtro por Cliente"
          placeholder="Todos os clientes"
        />
        <ShowForPermission rota="/ponto-eletronico" acao={ACAO.INCLUIR}>
          <Button onClick={() => { setEditing(null); setEditingId(null); setModalOpen(true); }}>
            <Plus size={18} /> Nova Marcacao
          </Button>
        </ShowForPermission>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 mb-6">
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-500/10">
              <Timer size={24} className="text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Base Mensal</p>
              <p className="text-2xl font-bold text-foreground-primary">{formatHoras(totais.base)}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-500/10">
              <Clock size={24} className="text-green-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Horas Trabalhadas</p>
              <p className="text-2xl font-bold text-foreground-primary">{formatHoras(totais.trabalhadas)}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-500/10">
              <Minus size={24} className="text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Horas Abatidas</p>
              <p className="text-2xl font-bold text-foreground-primary">{formatHoras(totais.abatidas)}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-red-500/10">
              <AlertTriangle size={24} className="text-red-500" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Horas Excedentes</p>
              <p className="text-2xl font-bold text-foreground-primary">{formatHoras(totais.excedentes)}</p>
              <p className="text-xs text-text-muted">{formatCurrency(totais.valor)}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-emerald-500/10">
              <DollarSign size={24} className="text-emerald-500" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Valor Acumulado no Mes</p>
              <p className="text-2xl font-bold text-foreground-primary">{formatCurrency(totais.valor)}</p>
              <p className="text-xs text-text-muted">{resumo.length} servico(s)</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground-primary">Fechamento Mensal</h2>
            <p className="text-sm text-text-secondary">Excedente = trabalhadas - abatidas - base do servico</p>
          </div>
          <button
            onClick={() => carregar(true)}
            className="p-2 rounded-lg border border-border-primary hover:bg-background-hover transition-colors"
            title="Recalcular"
            disabled={refreshing}
          >
            <RefreshCw size={18} className={`text-text-secondary ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
        <DataTable
          columns={columnsResumo}
          data={resumo}
          loading={loading}
          emptyMessage="Nenhum fechamento encontrado para o periodo"
        />
        <div className="flex flex-wrap items-center justify-end gap-6 mt-4 pt-4 border-t border-border-subtle">
          <div className="text-sm text-text-secondary">
            Base: <span className="font-semibold text-text-primary">{formatHoras(totais.base)}</span>
          </div>
          <div className="text-sm text-text-secondary">
            Trabalhadas: <span className="font-semibold text-text-primary">{formatHoras(totais.trabalhadas)}</span>
          </div>
          <div className="text-sm text-text-secondary">
            Abatidas: <span className="font-semibold text-text-primary">{formatHoras(totais.abatidas)}</span>
          </div>
          <div className="text-sm text-text-secondary">
            Excedentes: <span className="font-semibold text-text-primary">{formatHoras(totais.excedentes)}</span>
          </div>
          <div className="text-sm text-text-secondary">
            Valor Acumulado: <span className="font-semibold text-accent-primary">{formatCurrency(totais.valor)}</span>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <User size={18} className="text-text-secondary" />
            <h2 className="text-lg font-semibold text-foreground-primary">Marcacoes</h2>
            {selectedDay && (
              <button
                onClick={() => setSelectedDay(null)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-primary/10 text-xs font-medium text-accent-primary hover:bg-accent-primary/20"
                title="Limpar filtro do dia"
              >
                Dia {formatDate(selectedDay)} <Minus size={12} />
              </button>
            )}
          </div>
          <button
            onClick={() => carregar(true)}
            className="p-2 rounded-lg border border-border-primary hover:bg-background-hover transition-colors"
            title="Atualizar"
            disabled={refreshing}
          >
            <RefreshCw size={18} className={`text-text-secondary ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
        <DataTable
          columns={columns}
          data={lancamentosFiltrados}
          loading={loading}
          emptyMessage="Nenhuma marcacao cadastrada no periodo"
        />
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6 mb-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-bg-muted transition-colors" title="Mes anterior">
              <ChevronLeft size={18} className="text-text-secondary" />
            </button>
            <h2 className="text-lg font-heading font-bold text-foreground-primary">
              {MONTH_NAMES[calendarDate.getMonth()]} {calendarDate.getFullYear()}
            </h2>
            <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-bg-muted transition-colors" title="Proximo mes">
              <ChevronRight size={18} className="text-text-secondary" />
            </button>
          </div>

          {selectedDay && (
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-xs text-accent-primary font-medium">
                Filtrando: {formatDate(selectedDay)}
              </span>
              <button
                onClick={() => setSelectedDay(null)}
                className="text-xs text-text-muted hover:text-accent-red transition-colors"
              >
                limpar
              </button>
            </div>
          )}

          <div className="grid grid-cols-7 gap-1 mb-2">
            {WEEKDAYS.map((d) => (
              <div key={d} className="text-center text-xs font-medium text-text-muted py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((item, i) => {
              const isSelected = selectedDay === item.date;
              const hasHours = !!item.horas;
              let bgClass = '';
              let textClass = item.horas ? 'text-accent-primary' : 'text-text-secondary';
              let borderClass = 'border-border-subtle';

              if (item.day === 0) {
                bgClass = '';
                borderClass = 'border-transparent';
              } else if (isSelected) {
                bgClass = 'bg-accent-primary/15 ring-2 ring-accent-primary/30';
                borderClass = 'border-accent-primary';
                textClass = 'text-accent-primary font-bold';
              } else if (item.isFeriado && item.isWeekend) {
                bgClass = hasHours ? 'bg-purple-500/15' : 'bg-purple-500/10';
                borderClass = 'border-purple-400';
                textClass = 'text-purple-600';
              } else if (item.isFeriado) {
                bgClass = hasHours ? 'bg-purple-500/10' : 'bg-purple-500/5';
                borderClass = 'border-purple-300';
                textClass = 'text-purple-600';
              } else if (item.isSunday && hasHours) {
                bgClass = 'bg-red-500/10';
                borderClass = 'border-red-300';
                textClass = 'text-red-600';
              } else if (item.isSunday) {
                bgClass = 'bg-red-500/5';
                borderClass = 'border-red-200';
                textClass = 'text-red-500';
              } else if (item.isWeekend && hasHours) {
                bgClass = 'bg-orange-500/10';
                borderClass = 'border-orange-300';
                textClass = 'text-orange-600';
              } else if (item.isWeekend) {
                bgClass = 'bg-orange-500/5';
                borderClass = 'border-orange-200';
                textClass = 'text-orange-500';
              } else if (hasHours) {
                bgClass = 'bg-accent-primary/5';
                borderClass = 'border-accent-primary/30';
              }

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => item.day > 0 && handleDayClick(item.date)}
                  disabled={item.day === 0}
                  className={`min-h-[56px] p-1 rounded-lg border text-[11px] transition-colors text-left cursor-pointer ${borderClass} ${bgClass}`}
                >
                  {item.day > 0 && (
                    <>
                      <div className={`text-right font-medium ${textClass}`}>
                        {item.day}
                      </div>
                      {item.horas && (
                        <div className="mt-0.5">
                          <div className={`font-bold ${item.isFeriado ? 'text-purple-600' : item.isSunday ? 'text-red-600' : item.isWeekend ? 'text-orange-600' : 'text-accent-primary'}`}>{formatHoras(item.horas.horas)}</div>
                          <div className="text-[10px] text-text-muted leading-tight">{formatCurrency(item.horas.valor)}</div>
                        </div>
                      )}
                      {item.isFeriado && (
                        <div className="text-[9px] text-purple-500 leading-tight mt-0.5 truncate" title={item.nomeFeriado}>
                          {item.nomeFeriado}
                        </div>
                      )}
                    </>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-border-subtle">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-orange-100 border border-orange-300"></div>
              <span className="text-[11px] text-text-muted">Sabado</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-red-100 border border-red-300"></div>
              <span className="text-[11px] text-text-muted">Domingo</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-purple-100 border border-purple-300"></div>
              <span className="text-[11px] text-text-muted">Feriado</span>
            </div>
          </div>
        </Card>

        <Card>
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-foreground-primary">Valor Diario</h2>
            <p className="text-sm text-text-secondary">Valores acumulados por dia no mes</p>
          </div>
          {chartData.length === 0 ? (
            <p className="text-sm text-text-muted py-12 text-center">Sem marcacoes no periodo</p>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-primary, #e5e7eb)" opacity={0.4} />
                  <XAxis dataKey="dia" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => formatCurrency(Number(v))} width={90} />
                  <Tooltip content={<PontoValorTooltip />} />
                  {metaDiaria != null && (
                    <ReferenceLine
                      y={metaDiaria}
                      stroke="#6b7280"
                      strokeDasharray="4 4"
                      strokeWidth={1.5}
                      label={{ value: 'Meta', position: 'insideTopRight', fontSize: 11, fill: '#6b7280' }}
                    />
                  )}
                  {metaDiaria != null ? (
                    <>
                      <Line type="monotone" dataKey="valorMenor" stroke={COR_VALOR_MENOR} strokeWidth={2} dot={false} connectNulls={false} isAnimationActive={false} />
                      <Line type="monotone" dataKey="valorIgual" stroke={COR_VALOR_IGUAL} strokeWidth={2} dot={false} connectNulls={false} isAnimationActive={false} />
                      <Line type="monotone" dataKey="valorMaior" stroke={COR_VALOR_MAIOR} strokeWidth={2} dot={false} connectNulls={false} isAnimationActive={false} />
                      <Line type="monotone" dataKey="valor" stroke="transparent" strokeWidth={0} dot={<PontoValorDot />} activeDot={false} isAnimationActive={false} />
                    </>
                  ) : (
                    <Line type="monotone" dataKey="valor" stroke={COR_VALOR_MAIOR} strokeWidth={2} dot={{ r: 3 }} />
                  )}
                </LineChart>
              </ResponsiveContainer>
              {metaDiaria != null && (
                <div className="flex items-center justify-center gap-4 mt-2 text-[11px] text-text-muted">
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-0.5 rounded bg-[#ef4444]" /> Abaixo da meta
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-0.5 rounded bg-[#3b82f6]" /> Na meta
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-0.5 rounded bg-[#10b981]" /> Acima da meta
                  </span>
                </div>
              )}
            </>
          )}
        </Card>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        title={editingId ? 'Editar Marcacao' : 'Nova Marcacao'}
        helpKey="ponto-eletronico:marcacao"
      >
        <PontoLancamentoForm
          key={`ponto-form-${editingId ?? 'new'}`}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
          initial={editing}
          editingId={editingId}
        />
      </Modal>

      <Modal
        isOpen={fotoVisualizada !== null}
        onClose={() => setFotoVisualizada(null)}
        title="Foto da Marcacao"
      >
        {fotoVisualizada && (
          <div className="space-y-3">
            <img src={fotoVisualizada.foto ?? ''} alt="Foto da marcacao" className="w-full rounded-lg border border-border-subtle" />
            <div className="text-sm text-text-secondary space-y-1">
              <p><span className="font-medium text-text-primary">Usuario:</span> {fotoVisualizada.usuarioNome || '-'}</p>
              <p><span className="font-medium text-text-primary">Data:</span> {formatDate(fotoVisualizada.dataServico)} {fotoVisualizada.horaLancamento}</p>
              {fotoVisualizada.latitude != null && fotoVisualizada.longitude != null && (
                <a
                  href={`https://www.google.com/maps?q=${fotoVisualizada.latitude},${fotoVisualizada.longitude}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-accent-primary hover:underline"
                >
                  <MapPin size={14} /> Ver local no mapa
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={confirmDelete !== null}
        onClose={() => setConfirmDelete(null)}
        onConfirm={handleDelete}
        title="Excluir Marcacao"
        message="Tem certeza que deseja excluir esta marcacao? O fechamento do mes sera recalculado."
        variant="danger"
        confirmLabel="Excluir"
        loading={deleting}
      />
    </Layout>
  );
}
