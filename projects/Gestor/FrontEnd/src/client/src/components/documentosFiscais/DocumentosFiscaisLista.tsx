import { useCallback, useEffect, useMemo, useState } from 'react';
import { Download, RefreshCw, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { DataTable, createColumnHelper } from '@/components/ui/DataTable';
import { ShowForPermission } from '@/components/ui/ShowForPermission';
import { DocumentoFiscalModal } from '@/components/documentosFiscais/DocumentoFiscalModal';
import { useToast } from '@/context/ToastContext';
import { ACAO } from '@/lib/permissions';
import api, { getErrorMsg } from '@/lib/api';

export type TipoDocumentoFiscal = 'Danfe' | 'XML';
export type TipoFiltro = 'todos' | TipoDocumentoFiscal;

interface DocumentoFiscal {
  nome: string;
  tamanho: number;
  modificado: string;
  competencia: string;
  tipo: TipoDocumentoFiscal;
  caminho: string;
}

const columnHelper = createColumnHelper<DocumentoFiscal>();

const NOMES_MESES = [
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

const MESES = NOMES_MESES.map((nome, indice) => ({
  valor: indice + 1,
  nome,
  abrev: nome.slice(0, 3),
}));

function nomeDoMes(valor: number): string {
  return NOMES_MESES[valor - 1] ?? String(valor);
}

function partesCompetencia(competencia: string): { ano: string; mes: number } {
  const digitos = competencia.replace(/\D/g, '');
  return {
    ano: digitos.slice(0, 4),
    mes: Number(digitos.slice(4, 6)),
  };
}

function formatarTamanho(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const unidades = ['B', 'KB', 'MB', 'GB'];
  let valor = bytes;
  let indice = 0;
  while (valor >= 1024 && indice < unidades.length - 1) {
    valor /= 1024;
    indice += 1;
  }
  return `${valor.toLocaleString('pt-BR', { maximumFractionDigits: indice === 0 ? 0 : 1 })} ${unidades[indice]}`;
}

function formatarDataHora(iso: string): string {
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return iso || '-';
  return data.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
}

interface DocumentosFiscaisListaProps {
  permitirExcluir?: boolean;
  className?: string;
  anoInicial?: string;
  mesesIniciais?: number[];
  tipoInicial?: TipoFiltro;
}

export function DocumentosFiscaisLista({
  permitirExcluir = true,
  className = '',
  anoInicial,
  mesesIniciais,
  tipoInicial = 'todos',
}: DocumentosFiscaisListaProps) {
  const { addToast } = useToast();

  const [anoLista, setAnoLista] = useState<string>(() => anoInicial ?? String(new Date().getFullYear()));
  const [mesesLista, setMesesLista] = useState<number[]>(() => mesesIniciais ?? [new Date().getMonth() + 1]);
  const [tipoFiltro, setTipoFiltro] = useState<TipoFiltro>(tipoInicial);
  const [documentos, setDocumentos] = useState<DocumentoFiscal[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<DocumentoFiscal | null>(null);
  const [excluindo, setExcluindo] = useState(false);
  const [documentoVisualizar, setDocumentoVisualizar] = useState<DocumentoFiscal | null>(null);

  const anosDisponiveis = useMemo(() => {
    const atual = new Date().getFullYear();
    const anos: string[] = [];
    for (let ano = atual + 1; ano >= 2000; ano -= 1) {
      anos.push(String(ano));
    }
    if (!anos.includes(anoLista)) {
      anos.push(anoLista);
      anos.sort((a, b) => Number(b) - Number(a));
    }
    return anos;
  }, [anoLista]);

  const carregarDocumentos = useCallback(
    async (ano: string = anoLista, meses: number[] = mesesLista, filtro: TipoFiltro = tipoFiltro) => {
      if (!ano || meses.length === 0) {
        setDocumentos([]);
        return;
      }
      setCarregando(true);
      setErro(null);
      try {
        const competencias = meses.map((mes) => `${ano}-${String(mes).padStart(2, '0')}`);
        const respostas = await Promise.all(
          competencias.map((competencia) => {
            const params: Record<string, string> = { data_competencia: competencia };
            if (filtro !== 'todos') params.tipo = filtro;
            return api.get<DocumentoFiscal[]>('/documentos-fiscais', { params });
          }),
        );
        const unidos = respostas.flatMap((res) => (Array.isArray(res.data) ? res.data : []));
        unidos.sort((a, b) => {
          if (a.modificado === b.modificado) return a.nome.localeCompare(b.nome);
          return b.modificado.localeCompare(a.modificado);
        });
        setDocumentos(unidos);
      } catch (err) {
        setErro(getErrorMsg(err, 'Erro ao listar documentos fiscais'));
        setDocumentos([]);
      } finally {
        setCarregando(false);
      }
    },
    [anoLista, mesesLista, tipoFiltro],
  );

  const toggleMes = (mes: number) => {
    setMesesLista((prev) => {
      if (prev.includes(mes)) {
        if (prev.length === 1) {
          addToast('warning', 'Selecione ao menos um mês');
          return prev;
        }
        return prev.filter((m) => m !== mes);
      }
      return [...prev, mes].sort((a, b) => a - b);
    });
  };

  const selecionarTodosMeses = () => {
    setMesesLista((prev) => (prev.length === 12 ? [new Date().getMonth() + 1] : MESES.map((m) => m.valor)));
  };

  useEffect(() => {
    void carregarDocumentos();
  }, [carregarDocumentos]);

  const baixarDocumento = useCallback(
    async (doc: DocumentoFiscal) => {
      try {
        const res = await api.get('/documentos-fiscais/download', {
          params: { data_competencia: doc.competencia, tipo: doc.tipo, nome: doc.nome },
          responseType: 'blob',
        });
        const blob = res.data as Blob;
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = doc.nome;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
      } catch (err) {
        addToast('error', getErrorMsg(err, 'Erro ao baixar documento'));
      }
    },
    [addToast],
  );

  const handleExcluir = async () => {
    const documento = confirmDelete;
    if (!documento) return;
    setExcluindo(true);
    try {
      await api.delete('/documentos-fiscais', {
        params: {
          data_competencia: documento.competencia,
          tipo: documento.tipo,
          nome: documento.nome,
        },
      });
      addToast('success', `Documento "${documento.nome}" excluído com sucesso`);
      setConfirmDelete(null);
      void carregarDocumentos();
    } catch (err) {
      addToast('error', getErrorMsg(err, 'Erro ao excluir documento'));
    } finally {
      setExcluindo(false);
    }
  };

  const columns = useMemo(
    () => [
      columnHelper.accessor((doc) => partesCompetencia(doc.competencia).ano, {
        id: 'ano',
        header: 'Ano de Vigência',
        enableSorting: true,
        size: 110,
      }),
      columnHelper.accessor((doc) => partesCompetencia(doc.competencia).mes, {
        id: 'mes',
        header: 'Mês de Vigência',
        enableSorting: true,
        size: 130,
        cell: (info) => nomeDoMes(info.getValue()),
      }),
      columnHelper.accessor('tipo', {
        header: 'Tipo',
        enableSorting: true,
        size: 80,
        cell: (info) => (
          <button
            type="button"
            onClick={() => setDocumentoVisualizar(info.row.original)}
            className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold cursor-pointer transition-shadow hover:ring-2 hover:ring-offset-1 ${
              info.getValue() === 'XML'
                ? 'bg-amber-100 text-amber-700 hover:ring-amber-300'
                : 'bg-sky-100 text-sky-700 hover:ring-sky-300'
            }`}
            title="Abrir documento para visualizar e compartilhar"
            aria-label={`Abrir documento ${info.row.original.nome}`}
          >
            {info.getValue()}
          </button>
        ),
      }),
      columnHelper.accessor('nome', { header: 'Arquivo', enableSorting: true }),
      columnHelper.accessor('tamanho', {
        header: 'Tamanho',
        enableSorting: true,
        meta: { align: 'right' } as Record<string, string>,
        cell: (info) => formatarTamanho(info.getValue()),
      }),
      columnHelper.accessor('modificado', {
        header: 'Enviado em',
        enableSorting: true,
        cell: (info) => formatarDataHora(info.getValue()),
      }),
      columnHelper.display({
        id: 'acoes',
        header: '',
        enableColumnFilter: false,
        enableSorting: false,
        size: permitirExcluir ? 190 : 110,
        cell: ({ row }) => (
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => void baixarDocumento(row.original)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-border-subtle hover:bg-bg-muted text-text-secondary hover:text-accent-primary transition-colors"
              title="Baixar arquivo"
            >
              <Download size={14} /> Baixar
            </button>
            {permitirExcluir && (
              <ShowForPermission rota="/documentos-fiscais" acao={ACAO.EXCLUIR}>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(row.original)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-border-subtle hover:bg-red-50 text-text-secondary hover:text-accent-red transition-colors"
                  title="Excluir arquivo"
                >
                  <Trash2 size={14} /> Excluir
                </button>
              </ShowForPermission>
            )}
          </div>
        ),
      }),
    ],
    [baixarDocumento, permitirExcluir],
  );

  return (
    <>
      <Card title="Documentos Enviados" className={className}>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-end gap-3">
            <div className="w-28">
              <label className="label-field">Ano</label>
              <select
                value={anoLista}
                onChange={(e) => setAnoLista(e.target.value)}
                className="input-field"
              >
                {anosDisponiveis.map((ano) => (
                  <option key={ano} value={ano}>
                    {ano}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="label-field">Meses de Vigência</label>
              <div className="flex flex-wrap gap-1.5">
                {MESES.map((mes) => {
                  const ativo = mesesLista.includes(mes.valor);
                  return (
                    <button
                      key={mes.valor}
                      type="button"
                      onClick={() => toggleMes(mes.valor)}
                      title={mes.nome}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        ativo
                          ? 'bg-accent-primary text-white border-accent-primary'
                          : 'bg-bg-card text-text-secondary border-border-subtle hover:bg-bg-muted'
                      }`}
                    >
                      {mes.abrev}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={selecionarTodosMeses}
                  title={mesesLista.length === 12 ? 'Selecionar apenas o mês atual' : 'Selecionar todos os meses'}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    mesesLista.length === 12
                      ? 'bg-accent-primary text-white border-accent-primary'
                      : 'bg-bg-card text-text-secondary border-border-subtle hover:bg-bg-muted'
                  }`}
                >
                  Todos
                </button>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="label-field">Tipo</label>
              <select
                value={tipoFiltro}
                onChange={(e) => setTipoFiltro(e.target.value as TipoFiltro)}
                className="input-field"
              >
                <option value="todos">Todos</option>
                <option value="Danfe">Danfe</option>
                <option value="XML">XML</option>
              </select>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void carregarDocumentos()}
            className="p-2 rounded-lg border border-border-primary hover:bg-background-hover transition-colors"
            title="Atualizar"
          >
            <RefreshCw size={18} className="text-text-secondary" />
          </button>
        </div>
        <DataTable
          columns={columns}
          data={documentos}
          loading={carregando}
          error={erro}
          emptyMessage="Nenhum documento enviado para os meses selecionados"
        />
      </Card>

      <DocumentoFiscalModal
        documento={documentoVisualizar}
        onClose={() => setDocumentoVisualizar(null)}
      />

      {permitirExcluir && (
        <ConfirmDialog
          isOpen={confirmDelete !== null}
          onClose={() => {
            if (!excluindo) setConfirmDelete(null);
          }}
          onConfirm={() => void handleExcluir()}
          title="Excluir Documento"
          message={`Tem certeza que deseja excluir o arquivo "${confirmDelete?.nome ?? ''}"? Esta ação não pode ser desfeita.`}
          variant="danger"
          confirmLabel="Excluir"
          loading={excluindo}
        />
      )}
    </>
  );
}
