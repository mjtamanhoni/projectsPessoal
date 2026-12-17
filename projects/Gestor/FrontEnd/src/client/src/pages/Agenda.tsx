import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/ui/Layout';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import api, { getErrorMsg } from '@/lib/api';
import { cn } from '@/lib/utils';
import { getFeriadosBrasil } from '@/lib/feriados';
import type { Usuario } from '@/types';
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  MessageSquare,
  Pencil,
  Plus,
  Send,
  User,
  X,
} from 'lucide-react';

interface Agendamento {
  id: number;
  empresa_id: number;
  usuario_id: number;
  usuario_nome: string;
  criado_por_usuario_id: number;
  criado_por_nome: string;
  titulo: string;
  descricao: string;
  local: string;
  inicio: string;
  fim: string | null;
  dia_todo: boolean;
  situacao: number;
  concluido_em: string | null;
  cancelado_em: string | null;
  motivo_cancelamento: string;
  created_at: string;
}

interface Comentario {
  id: number;
  usuario_id: number;
  usuario_nome: string;
  comentario: string;
  created_at: string;
}

type Escopo = 'meus' | 'criados';

interface FormState {
  id: number | null;
  usuarioId: number;
  titulo: string;
  descricao: string;
  local: string;
  inicio: string;
  fim: string;
  diaTodo: boolean;
}

const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];

function chaveDia(d: Date): string {
  const ano = d.getFullYear();
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

function isoDia(d: Date): string {
  return chaveDia(d);
}

function toLocalInput(d: Date): string {
  const ano = d.getFullYear();
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  const hora = String(d.getHours()).padStart(2, '0');
  const minuto = String(d.getMinutes()).padStart(2, '0');
  return `${ano}-${mes}-${dia}T${hora}:${minuto}`;
}

function formatarHora(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function formatarDataHora(iso: string | null): string {
  if (!iso) return '-';
  const d = new Date(iso);
  return `${d.toLocaleDateString('pt-BR')} ${d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
}

function formatarDiaLongo(d: Date): string {
  const texto = d.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function parseDataLocal(data: string): Date {
  const [ano, mes, dia] = data.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

function rotuloSituacao(situacao: number): string {
  if (situacao === 1) return 'Concluido';
  if (situacao === 2) return 'Cancelado';
  return 'Em aberto';
}

function classeSituacao(situacao: number): string {
  if (situacao === 1) return 'bg-green-500/20 text-green-700';
  if (situacao === 2) return 'bg-red-500/15 text-red-600';
  return 'bg-blue-500/15 text-blue-700';
}

function classeEvento(situacao: number): string {
  return cn(classeSituacao(situacao), situacao === 2 && 'line-through');
}

function formInicial(usuarioId: number, dia?: Date): FormState {
  const base = dia ? new Date(dia) : new Date();
  if (dia) {
    base.setHours(9, 0, 0, 0);
  } else {
    base.setMinutes(0, 0, 0);
    base.setHours(base.getHours() + 1);
  }
  return {
    id: null,
    usuarioId,
    titulo: '',
    descricao: '',
    local: '',
    inicio: toLocalInput(base),
    fim: '',
    diaTodo: false,
  };
}

export function Agenda() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const meuId = user?.id ?? 0;
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();
  const [mesAtual, setMesAtual] = useState(() => {
    const hoje = new Date();
    return new Date(hoje.getFullYear(), hoje.getMonth(), 1);
  });
  const [escopo, setEscopo] = useState<Escopo>('meus');
  const [itens, setItens] = useState<Agendamento[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  const [form, setForm] = useState<FormState | null>(null);
  const [salvando, setSalvando] = useState(false);

  const [detalhe, setDetalhe] = useState<Agendamento | null>(null);
  const [comentarios, setComentarios] = useState<Comentario[]>([]);
  const [novoComentario, setNovoComentario] = useState('');
  const [enviandoComentario, setEnviandoComentario] = useState(false);
  const [processando, setProcessando] = useState(false);

  const [cancelando, setCancelando] = useState<Agendamento | null>(null);
  const [motivo, setMotivo] = useState('');
  const [diaLista, setDiaLista] = useState<Date | null>(null);

  useEffect(() => {
    api.get('/usuarios').then((res) => setUsuarios(res.data as Usuario[])).catch(() => {});
  }, []);

  const carregar = useCallback(async () => {
    setCarregando(true);
    try {
      const inicio = isoDia(new Date(mesAtual.getFullYear(), mesAtual.getMonth(), 1));
      const fim = isoDia(new Date(mesAtual.getFullYear(), mesAtual.getMonth() + 1, 1));
      const res = await api.get('/agendamentos', { params: { inicio, fim, escopo } });
      setItens(res.data as Agendamento[]);
    } catch (err) {
      addToast('error', getErrorMsg(err, 'Erro ao carregar agendamentos'));
    } finally {
      setCarregando(false);
    }
  }, [mesAtual, escopo, addToast]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const recarregarComentarios = useCallback(async (id: number) => {
    try {
      const res = await api.get(`/agendamentos/${id}/comentarios`);
      setComentarios(res.data as Comentario[]);
    } catch {
      setComentarios([]);
    }
  }, []);

  const abrirDetalhe = useCallback((item: Agendamento) => {
    setDetalhe(item);
    setNovoComentario('');
    recarregarComentarios(item.id);
  }, [recarregarComentarios]);

  const fecharDetalhe = useCallback(() => {
    setDetalhe(null);
    setComentarios([]);
    setNovoComentario('');
    if (searchParams.get('id')) setSearchParams({}, { replace: true });
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (!idParam) return;
    const id = Number(idParam);
    if (!Number.isFinite(id) || id <= 0) return;
    let ativo = true;
    api.get(`/agendamentos/${id}`)
      .then((res) => {
        if (!ativo) return;
        const item = res.data as Agendamento;
        const data = new Date(item.inicio);
        setMesAtual(new Date(data.getFullYear(), data.getMonth(), 1));
        abrirDetalhe(item);
      })
      .catch((err) => {
        if (!ativo) return;
        addToast('error', getErrorMsg(err, 'Agendamento nao encontrado'));
        setSearchParams({}, { replace: true });
      });
    return () => { ativo = false; };
  }, [searchParams, setSearchParams, abrirDetalhe, addToast]);

  const celulas = useMemo(() => {
    const primeiro = new Date(mesAtual.getFullYear(), mesAtual.getMonth(), 1);
    const diasNoMes = new Date(mesAtual.getFullYear(), mesAtual.getMonth() + 1, 0).getDate();
    const celulas: (Date | null)[] = [];
    for (let i = 0; i < primeiro.getDay(); i++) celulas.push(null);
    for (let d = 1; d <= diasNoMes; d++) {
      celulas.push(new Date(mesAtual.getFullYear(), mesAtual.getMonth(), d));
    }
    while (celulas.length % 7 !== 0) celulas.push(null);
    return celulas;
  }, [mesAtual]);

  const porDia = useMemo(() => {
    const mapa = new Map<string, Agendamento[]>();
    for (const ev of itens) {
      const k = chaveDia(new Date(ev.inicio));
      const arr = mapa.get(k) ?? [];
      arr.push(ev);
      mapa.set(k, arr);
    }
    for (const arr of mapa.values()) {
      arr.sort((a, b) => new Date(a.inicio).getTime() - new Date(b.inicio).getTime());
    }
    return mapa;
  }, [itens]);

  const eventosDoDia = useMemo(
    () => (diaLista ? porDia.get(chaveDia(diaLista)) ?? [] : []),
    [diaLista, porDia]
  );

  const mesTitulo = useMemo(() => {
    const texto = mesAtual.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  }, [mesAtual]);

  const feriados = useMemo(() => getFeriadosBrasil(mesAtual.getFullYear()), [mesAtual]);
  const feriadosMap = useMemo(
    () => new Map(feriados.map((f) => [f.date, f])),
    [feriados]
  );
  const feriadosDoMesAtual = useMemo(() => {
    const prefixo = `${mesAtual.getFullYear()}-${String(mesAtual.getMonth() + 1).padStart(2, '0')}-`;
    return feriados.filter((f) => f.date.startsWith(prefixo));
  }, [feriados, mesAtual]);

  const hojeChave = chaveDia(new Date());

  const irMes = (delta: number) => {
    setMesAtual((atual) => new Date(atual.getFullYear(), atual.getMonth() + delta, 1));
  };

  const abrirNovo = (dia?: Date) => {
    setForm(formInicial(meuId, dia));
  };

  const abrirEdicao = (item: Agendamento) => {
    setForm({
      id: item.id,
      usuarioId: item.usuario_id,
      titulo: item.titulo,
      descricao: item.descricao,
      local: item.local,
      inicio: toLocalInput(new Date(item.inicio)),
      fim: item.fim ? toLocalInput(new Date(item.fim)) : '',
      diaTodo: item.dia_todo,
    });
  };

  const salvar = async (e: FormEvent) => {
    e.preventDefault();
    if (!form) return;
    const titulo = form.titulo.trim();
    if (!titulo) {
      addToast('error', 'Informe o titulo');
      return;
    }
    if (!form.inicio) {
      addToast('error', 'Informe a data/hora de inicio');
      return;
    }
    const inicio = form.diaTodo ? `${form.inicio.slice(0, 10)}T00:00` : form.inicio;
    const payload = {
      usuario_id: form.usuarioId,
      titulo,
      descricao: form.descricao.trim(),
      local: form.local.trim(),
      inicio,
      fim: form.fim ? (form.diaTodo ? `${form.fim.slice(0, 10)}T00:00` : form.fim) : '',
      dia_todo: form.diaTodo,
    };
    setSalvando(true);
    try {
      if (form.id) {
        await api.put(`/agendamentos/${form.id}`, payload);
        addToast('success', 'Agendamento atualizado');
      } else {
        await api.post('/agendamentos', payload);
        addToast('success', 'Agendamento criado');
      }
      setForm(null);
      carregar();
    } catch (err) {
      addToast('error', getErrorMsg(err, 'Erro ao salvar agendamento'));
    } finally {
      setSalvando(false);
    }
  };

  const concluir = async (item: Agendamento) => {
    setProcessando(true);
    try {
      await api.post(`/agendamentos/${item.id}/concluir`);
      addToast('success', 'Agendamento concluido');
      fecharDetalhe();
      carregar();
    } catch (err) {
      addToast('error', getErrorMsg(err, 'Erro ao concluir agendamento'));
    } finally {
      setProcessando(false);
    }
  };

  const confirmarCancelamento = async () => {
    if (!cancelando) return;
    setProcessando(true);
    try {
      await api.post(`/agendamentos/${cancelando.id}/cancelar`, { motivo: motivo.trim() });
      addToast('success', 'Agendamento cancelado');
      setCancelando(null);
      setMotivo('');
      fecharDetalhe();
      carregar();
    } catch (err) {
      addToast('error', getErrorMsg(err, 'Erro ao cancelar agendamento'));
    } finally {
      setProcessando(false);
    }
  };

  const enviarComentario = async () => {
    if (!detalhe) return;
    const texto = novoComentario.trim();
    if (!texto) return;
    setEnviandoComentario(true);
    try {
      await api.post(`/agendamentos/${detalhe.id}/comentarios`, { comentario: texto });
      setNovoComentario('');
      await recarregarComentarios(detalhe.id);
      carregar();
    } catch (err) {
      addToast('error', getErrorMsg(err, 'Erro ao enviar comentario'));
    } finally {
      setEnviandoComentario(false);
    }
  };

  const podeEditar = !!detalhe && detalhe.criado_por_usuario_id === meuId && detalhe.situacao === 0;
  const podeConcluir = !!detalhe && detalhe.usuario_id === meuId && detalhe.situacao === 0;
  const podeComentar = !!detalhe && detalhe.situacao !== 2
    && (detalhe.usuario_id === meuId || detalhe.criado_por_usuario_id === meuId);

  const podeConcluirItem = (item: Agendamento) => item.usuario_id === meuId && item.situacao === 0;
  const podeCancelarItem = (item: Agendamento) => item.criado_por_usuario_id === meuId && item.situacao === 0;

  const abrirDia = (dia: Date, eventos: Agendamento[]) => {
    if (eventos.length === 0) {
      abrirNovo(dia);
    } else {
      setDiaLista(dia);
    }
  };

  const voltar = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate('/');
  };

  return (
    <Layout>
      <PageHeader title="Agenda" subtitle="Seus agendamentos e compromissos">
        <Button variant="secondary" onClick={voltar}>
          <ArrowLeft size={16} className="mr-1" /> Voltar
        </Button>
        <Button onClick={() => abrirNovo()}>
          <Plus size={16} className="mr-1" /> Novo agendamento
        </Button>
      </PageHeader>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => irMes(-1)}
            className="p-2 rounded-lg hover:bg-background-hover transition-colors"
            title="Mes anterior"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => {
              const hoje = new Date();
              setMesAtual(new Date(hoje.getFullYear(), hoje.getMonth(), 1));
            }}
            className="px-3 py-1.5 text-sm rounded-lg hover:bg-background-hover transition-colors"
          >
            Hoje
          </button>
          <button
            type="button"
            onClick={() => irMes(1)}
            className="p-2 rounded-lg hover:bg-background-hover transition-colors"
            title="Proximo mes"
          >
            <ChevronRight size={18} />
          </button>
        </div>
        <h2 className="text-lg font-semibold text-text-primary min-w-48">{mesTitulo}</h2>

        <div className="ml-auto flex items-center gap-1 rounded-lg bg-bg-muted p-1">
          <button
            type="button"
            onClick={() => setEscopo('meus')}
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded-md transition-colors',
              escopo === 'meus' ? 'bg-bg-card text-text-primary shadow-sm' : 'text-text-secondary'
            )}
          >
            Minha agenda
          </button>
          <button
            type="button"
            onClick={() => setEscopo('criados')}
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded-md transition-colors',
              escopo === 'criados' ? 'bg-bg-card text-text-primary shadow-sm' : 'text-text-secondary'
            )}
          >
            Agendados por mim
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-border-subtle bg-bg-card p-3">
        <div className="flex flex-wrap items-center gap-4 px-2 pb-3 text-[11px] text-text-secondary">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-blue-500" /> Em aberto
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-green-500" /> Concluido
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-red-500" /> Cancelado
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm border border-purple-300 bg-purple-500/10" /> Feriado
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm border border-orange-300 bg-orange-500/10" /> Sábado
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm border border-red-300 bg-red-500/10" /> Domingo
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1 mb-1">
          {DIAS_SEMANA.map((d) => (
            <div key={d} className="text-center text-xs font-medium text-text-muted py-2">{d}</div>
          ))}
        </div>

        {carregando ? (
          <div className="py-16 flex justify-center"><Spinner /></div>
        ) : (
          <div className="grid grid-cols-7 gap-1">
            {celulas.map((cel, idx) => {
              if (!cel) {
                return <div key={`vazio-${idx}`} className="min-h-[104px] rounded-lg bg-bg-muted/30" />;
              }
              const k = chaveDia(cel);
              const eventos = porDia.get(k) ?? [];
              const isHoje = k === hojeChave;
              const feriado = feriadosMap.get(k);
              const diaSemana = cel.getDay();
              const isDomingo = diaSemana === 0;
              const isSabado = diaSemana === 6;
              const classeDia = feriado
                ? 'border-purple-300 bg-purple-500/5 hover:bg-purple-500/10'
                : isDomingo
                  ? 'border-red-200 bg-red-500/5 hover:bg-red-500/10'
                  : isSabado
                    ? 'border-orange-200 bg-orange-500/5 hover:bg-orange-500/10'
                    : isHoje
                      ? 'border-accent-primary/60 bg-accent-primary/5 hover:bg-accent-primary/10'
                      : 'border-border-subtle bg-bg-card hover:bg-background-hover';
              const classeNumero = feriado
                ? 'text-purple-600'
                : isDomingo
                  ? 'text-red-600'
                  : isSabado
                    ? 'text-orange-600'
                    : isHoje
                      ? 'text-accent-primary'
                      : 'text-text-secondary';
              return (
                <div
                  key={k}
                  role="button"
                  tabIndex={0}
                  onClick={() => abrirDia(cel, eventos)}
                  onKeyDown={(e) => { if (e.key === 'Enter') abrirDia(cel, eventos); }}
                  className={cn(
                    'min-h-[104px] rounded-lg border p-1.5 flex flex-col gap-1 cursor-pointer transition-colors',
                    classeDia,
                    isHoje && 'ring-2 ring-accent-primary/30'
                  )}
                  title={feriado ? feriado.nome : undefined}
                >
                  <span className={cn(
                    'text-xs font-semibold',
                    classeNumero,
                    isHoje && 'font-bold'
                  )}>
                    {cel.getDate()}
                  </span>
                  {feriado && (
                    <span className="text-[9px] font-medium leading-tight text-purple-600 line-clamp-2">
                      {feriado.nome}
                    </span>
                  )}
                  <div className="flex flex-col gap-1 overflow-hidden">
                    {eventos.slice(0, 3).map((ev) => (
                      <span
                        key={ev.id}
                        onClick={(e) => { e.stopPropagation(); abrirDetalhe(ev); }}
                        className={cn(
                          'truncate rounded px-1 py-0.5 text-[10px] font-medium cursor-pointer',
                          classeEvento(ev.situacao)
                        )}
                        title={ev.titulo}
                      >
                        {ev.dia_todo ? '' : `${formatarHora(ev.inicio)} `}{ev.titulo}
                      </span>
                    ))}
                    {eventos.length > 3 && (
                      <span className="text-[10px] text-text-muted">+{eventos.length - 3} mais</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-4 rounded-xl border border-border-subtle bg-bg-card p-4">
        <div className="flex items-center gap-2 mb-3">
          <CalendarDays size={16} className="text-purple-600" />
          <h3 className="text-sm font-semibold text-text-primary">Feriados de {mesTitulo}</h3>
        </div>
        {feriadosDoMesAtual.length === 0 ? (
          <p className="text-sm text-text-muted">Nenhum feriado nacional neste mês.</p>
        ) : (
          <ul className="space-y-3">
            {feriadosDoMesAtual.map((f) => {
              const data = parseDataLocal(f.date);
              const dia = String(data.getDate()).padStart(2, '0');
              const mes = String(data.getMonth() + 1).padStart(2, '0');
              const semana = data.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
              return (
                <li key={f.date} className="flex gap-3 rounded-lg border border-purple-200 bg-purple-500/5 p-3">
                  <div className="shrink-0 w-16 rounded-md bg-purple-500/15 px-2 py-1.5 text-center text-purple-700">
                    <div className="text-base font-bold leading-none">{dia}/{mes}</div>
                    <div className="text-[10px] font-medium uppercase mt-1">{semana}</div>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-text-primary">{f.nome}</p>
                    <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{f.descricao}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <Modal
        isOpen={diaLista !== null}
        onClose={() => setDiaLista(null)}
        title={diaLista ? formatarDiaLongo(diaLista) : 'Agendamentos do dia'}
        maxWidth="max-w-xl"
      >
        <div className="space-y-3">
          {eventosDoDia.length === 0 && (
            <p className="text-sm text-text-muted">Nenhum agendamento neste dia.</p>
          )}
          {eventosDoDia.map((ev) => {
            const podeC = podeConcluirItem(ev);
            const podeX = podeCancelarItem(ev);
            return (
              <div key={ev.id} className="rounded-lg border border-border-subtle p-3">
                <button
                  type="button"
                  onClick={() => { setDiaLista(null); abrirDetalhe(ev); }}
                  className="w-full text-left"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={cn('px-2 py-0.5 rounded-full text-[11px] font-medium', classeSituacao(ev.situacao))}>
                      {rotuloSituacao(ev.situacao)}
                    </span>
                    <span className="text-xs text-text-muted">
                      {ev.dia_todo
                        ? 'Dia inteiro'
                        : `${formatarHora(ev.inicio)}${ev.fim ? ` - ${formatarHora(ev.fim)}` : ''}`}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-text-primary mt-1">{ev.titulo}</p>
                  {ev.local && <p className="text-xs text-text-muted mt-0.5">{ev.local}</p>}
                  <p className="text-[11px] text-text-muted mt-0.5">Para: {ev.usuario_nome || '-'}</p>
                </button>
                {(podeC || podeX) && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {podeC && (
                      <Button onClick={() => concluir(ev)} disabled={processando}>
                        <Check size={14} className="mr-1" /> Concluir
                      </Button>
                    )}
                    {podeX && (
                      <Button variant="danger" onClick={() => { setMotivo(''); setCancelando(ev); }} disabled={processando}>
                        <X size={14} className="mr-1" /> Cancelar
                      </Button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          <div className="pt-2">
            <Button
              onClick={() => {
                const dia = diaLista;
                setDiaLista(null);
                abrirNovo(dia ?? undefined);
              }}
            >
              <Plus size={16} className="mr-1" /> Novo agendamento
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={form !== null}
        onClose={() => setForm(null)}
        title={form?.id ? 'Editar agendamento' : 'Novo agendamento'}
        maxWidth="max-w-xl"
      >
        {form && (
          <form onSubmit={salvar} className="space-y-4">
            <div>
              <label className="label-field">Titulo</label>
              <input
                type="text"
                className="input-field"
                value={form.titulo}
                onChange={(e) => setForm({ ...form, titulo: e.target.value })}
                maxLength={200}
                placeholder="Ex.: Reuniao com cliente"
                autoFocus
              />
            </div>

            <div>
              <label className="label-field">Para</label>
              <select
                className="input-field"
                value={form.usuarioId}
                onChange={(e) => setForm({ ...form, usuarioId: Number(e.target.value) })}
              >
                {usuarios.map((u) => {
                  const id = u.id ?? u.codigo ?? 0;
                  return <option key={id} value={id}>{u.nome}</option>;
                })}
              </select>
            </div>

            <label className="flex items-center gap-2 text-sm text-text-secondary">
              <input
                type="checkbox"
                checked={form.diaTodo}
                onChange={(e) => setForm({ ...form, diaTodo: e.target.checked })}
              />
              Dia inteiro
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="label-field">Inicio</label>
                <input
                  type={form.diaTodo ? 'date' : 'datetime-local'}
                  className="input-field"
                  value={form.diaTodo ? form.inicio.slice(0, 10) : form.inicio}
                  onChange={(e) => setForm({ ...form, inicio: form.diaTodo ? `${e.target.value}T00:00` : e.target.value })}
                />
              </div>
              <div>
                <label className="label-field">Fim (opcional)</label>
                <input
                  type={form.diaTodo ? 'date' : 'datetime-local'}
                  className="input-field"
                  value={form.diaTodo ? form.fim.slice(0, 10) : form.fim}
                  onChange={(e) => setForm({ ...form, fim: form.diaTodo ? (e.target.value ? `${e.target.value}T00:00` : '') : e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="label-field">Local (opcional)</label>
              <input
                type="text"
                className="input-field"
                value={form.local}
                onChange={(e) => setForm({ ...form, local: e.target.value })}
                maxLength={200}
              />
            </div>

            <div>
              <label className="label-field">Descricao (opcional)</label>
              <textarea
                className="input-field min-h-[80px]"
                value={form.descricao}
                onChange={(e) => setForm({ ...form, descricao: e.target.value })}
                maxLength={4000}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="secondary" onClick={() => setForm(null)}>Cancelar</Button>
              <Button type="submit" disabled={salvando}>{salvando ? 'Salvando...' : 'Salvar'}</Button>
            </div>
          </form>
        )}
      </Modal>

      <Modal
        isOpen={detalhe !== null}
        onClose={fecharDetalhe}
        title={detalhe?.titulo ?? 'Agendamento'}
        maxWidth="max-w-2xl"
      >
        {detalhe && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className={cn('px-2 py-0.5 rounded-full text-[11px] font-medium', classeSituacao(detalhe.situacao))}>
                {rotuloSituacao(detalhe.situacao)}
              </span>
              {detalhe.dia_todo && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-bg-muted text-text-secondary">
                  Dia inteiro
                </span>
              )}
            </div>

            <div className="space-y-2 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <Clock size={16} className="shrink-0 text-text-muted" />
                <span>
                  {detalhe.dia_todo
                    ? formatarDataHora(detalhe.inicio).split(' ')[0]
                    : formatarDataHora(detalhe.inicio)}
                  {detalhe.fim && !detalhe.dia_todo && ` ate ${formatarDataHora(detalhe.fim)}`}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <User size={16} className="shrink-0 text-text-muted" />
                <span>Destinatario: {detalhe.usuario_nome || '-'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays size={16} className="shrink-0 text-text-muted" />
                <span>Criado por: {detalhe.criado_por_nome || '-'}</span>
              </div>
              {detalhe.local && (
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="shrink-0 text-text-muted" />
                  <span>{detalhe.local}</span>
                </div>
              )}
            </div>

            {detalhe.descricao && (
              <div className="rounded-lg bg-bg-muted/60 p-3 text-sm text-text-primary whitespace-pre-wrap">
                {detalhe.descricao}
              </div>
            )}

            {detalhe.situacao === 2 && detalhe.motivo_cancelamento && (
              <div className="rounded-lg bg-red-500/10 p-3 text-sm text-red-600">
                Motivo do cancelamento: {detalhe.motivo_cancelamento}
              </div>
            )}

            {(podeConcluir || podeEditar) && (
              <div className="flex flex-wrap gap-2">
                {podeConcluir && (
                  <Button onClick={() => concluir(detalhe)} disabled={processando}>
                    <Check size={16} className="mr-1" /> Concluir
                  </Button>
                )}
                {podeEditar && (
                  <Button variant="secondary" onClick={() => { const item = detalhe; fecharDetalhe(); abrirEdicao(item); }} disabled={processando}>
                    <Pencil size={16} className="mr-1" /> Editar
                  </Button>
                )}
                {podeEditar && (
                  <Button variant="danger" onClick={() => { setMotivo(''); setCancelando(detalhe); }} disabled={processando}>
                    <X size={16} className="mr-1" /> Cancelar
                  </Button>
                )}
              </div>
            )}

            <div className="border-t border-border-subtle pt-4">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-text-primary mb-2">
                <MessageSquare size={16} /> Comentarios
              </h3>
              <div className="space-y-2 max-h-64 overflow-auto">
                {comentarios.length === 0 && (
                  <p className="text-xs text-text-muted">Nenhum comentario ainda.</p>
                )}
                {comentarios.map((c) => (
                  <div key={c.id} className="rounded-lg bg-bg-muted/50 p-2">
                    <div className="flex items-center justify-between text-[11px] text-text-muted">
                      <span className="font-medium text-text-secondary">{c.usuario_nome}</span>
                      <span>{formatarDataHora(c.created_at)}</span>
                    </div>
                    <p className="text-sm text-text-primary whitespace-pre-wrap mt-1">{c.comentario}</p>
                  </div>
                ))}
              </div>

              {podeComentar && (
                <div className="flex items-end gap-2 mt-3">
                  <textarea
                    className="input-field min-h-[44px] flex-1"
                    value={novoComentario}
                    onChange={(e) => setNovoComentario(e.target.value)}
                    placeholder="Escreva um comentario..."
                    maxLength={4000}
                  />
                  <Button onClick={enviarComentario} disabled={enviandoComentario || !novoComentario.trim()}>
                    <Send size={16} />
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={cancelando !== null}
        onClose={() => { setCancelando(null); setMotivo(''); }}
        title="Cancelar agendamento"
      >
        <p className="text-sm text-text-secondary mb-3">
          Informe o motivo do cancelamento (opcional).
        </p>
        <textarea
          className="input-field min-h-[80px]"
          value={motivo}
          onChange={(e) => setMotivo(e.target.value)}
          maxLength={255}
        />
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="secondary" onClick={() => { setCancelando(null); setMotivo(''); }}>Voltar</Button>
          <Button variant="danger" onClick={confirmarCancelamento} disabled={processando}>
            {processando ? 'Cancelando...' : 'Confirmar cancelamento'}
          </Button>
        </div>
      </Modal>
    </Layout>
  );
}
