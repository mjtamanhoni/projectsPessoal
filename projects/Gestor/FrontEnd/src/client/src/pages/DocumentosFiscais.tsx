import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, FileText, Loader2, RefreshCw, Upload, X } from 'lucide-react';
import { Layout } from '@/components/ui/Layout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { DataTable, createColumnHelper } from '@/components/ui/DataTable';
import { Input } from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';
import { ShowForPermission } from '@/components/ui/ShowForPermission';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { ACAO } from '@/lib/permissions';
import api, { getErrorMsg } from '@/lib/api';

type TipoDocumentoFiscal = 'Danfe' | 'XML';
type TipoFiltro = 'todos' | TipoDocumentoFiscal;

interface DocumentoFiscal {
  nome: string;
  tamanho: number;
  modificado: string;
  competencia: string;
  tipo: TipoDocumentoFiscal;
  caminho: string;
}

const TAMANHO_MAXIMO = 32 * 1024 * 1024;
const columnHelper = createColumnHelper<DocumentoFiscal>();

function mesAtual(): string {
  const agora = new Date();
  return `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}`;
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

export function DocumentosFiscais() {
  const { empresa } = useAuth();
  const { addToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [competencia, setCompetencia] = useState<string>(mesAtual);
  const [tipo, setTipo] = useState<TipoDocumentoFiscal>('Danfe');
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [enviando, setEnviando] = useState(false);

  const [competenciaLista, setCompetenciaLista] = useState<string>(mesAtual);
  const [tipoFiltro, setTipoFiltro] = useState<TipoFiltro>('todos');
  const [documentos, setDocumentos] = useState<DocumentoFiscal[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const cnpjEmpresa = (empresa?.cnpj_cpf ?? '').replace(/[^0-9A-Za-z]/g, '').toUpperCase();
  const pastaDestino = `${cnpjEmpresa ? `${cnpjEmpresa}/` : ''}Documentos/${competencia.replace('-', '')}/${tipo}`;
  const acceptArquivo =
    tipo === 'XML'
      ? '.xml,text/xml,application/xml'
      : '.pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg';

  const carregarDocumentos = useCallback(
    async (comp: string = competenciaLista, filtro: TipoFiltro = tipoFiltro) => {
      if (!comp) {
        setDocumentos([]);
        return;
      }
      setCarregando(true);
      setErro(null);
      try {
        const params: Record<string, string> = { data_competencia: comp };
        if (filtro !== 'todos') params.tipo = filtro;
        const res = await api.get<DocumentoFiscal[]>('/documentos-fiscais', { params });
        setDocumentos(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        setErro(getErrorMsg(err, 'Erro ao listar documentos fiscais'));
        setDocumentos([]);
      } finally {
        setCarregando(false);
      }
    },
    [competenciaLista, tipoFiltro],
  );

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

  const columns = useMemo(
    () => [
      columnHelper.accessor('tipo', {
        header: 'Tipo',
        enableSorting: true,
        size: 80,
        cell: (info) => (
          <span
            className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${
              info.getValue() === 'XML' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700'
            }`}
          >
            {info.getValue()}
          </span>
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
        size: 100,
        cell: ({ row }) => (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => void baixarDocumento(row.original)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-border-subtle hover:bg-bg-muted text-text-secondary hover:text-accent-primary transition-colors"
              title="Baixar arquivo"
            >
              <Download size={14} /> Baixar
            </button>
          </div>
        ),
      }),
    ],
    [baixarDocumento],
  );

  const limparArquivo = () => {
    setArquivo(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const alterarTipo = (novoTipo: TipoDocumentoFiscal) => {
    setTipo(novoTipo);
    limparArquivo();
  };

  const handleArquivoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selecionado = e.target.files?.[0] ?? null;
    if (selecionado && selecionado.size > TAMANHO_MAXIMO) {
      addToast('error', 'Arquivo muito grande (máx. 32MB)');
      e.target.value = '';
      setArquivo(null);
      return;
    }
    setArquivo(selecionado);
  };

  const handleUpload = async (e: FormEvent) => {
    e.preventDefault();
    if (!competencia) {
      addToast('error', 'Informe a data de competência');
      return;
    }
    if (!arquivo) {
      addToast('error', 'Selecione um arquivo para enviar');
      return;
    }

    const formData = new FormData();
    formData.append('data_competencia', competencia);
    formData.append('tipo', tipo);
    formData.append('arquivo', arquivo);

    setEnviando(true);
    try {
      const res = await api.post('/documentos-fiscais/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const resposta = res.data as { arquivo?: string };
      addToast('success', `Documento "${resposta.arquivo ?? arquivo.name}" enviado com sucesso`);
      limparArquivo();
      setCompetenciaLista(competencia);
      setTipoFiltro(tipo);
      void carregarDocumentos(competencia, tipo);
    } catch (err) {
      addToast('error', getErrorMsg(err, 'Erro ao enviar documento fiscal'));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Layout>
      <PageHeader title="Documentos Fiscais" subtitle="Envio de DANFE e XML por competência" />

      <Card title="Enviar Documento Fiscal">
        <ShowForPermission
          rota="/documentos-fiscais"
          acao={ACAO.INCLUIR}
          fallback={
            <p className="text-sm text-text-muted">Você não tem permissão para incluir documentos fiscais.</p>
          }
        >
          <form onSubmit={handleUpload} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Data de Competência *"
                type="month"
                value={competencia}
                onChange={(e) => setCompetencia(e.target.value)}
                disabled={enviando}
                required
              />
              <div className="space-y-1.5">
                <label className="label-field">Tipo de Documento *</label>
                <div className="flex gap-2">
                  {(['Danfe', 'XML'] as const).map((opcao) => (
                    <button
                      key={opcao}
                      type="button"
                      onClick={() => alterarTipo(opcao)}
                      disabled={enviando}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                        tipo === opcao
                          ? 'bg-accent-primary text-white border-accent-primary'
                          : 'bg-bg-card text-text-secondary border-border-subtle hover:bg-bg-muted'
                      }`}
                    >
                      {opcao}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="label-field">Arquivo *</label>
              <div className="flex flex-wrap items-center gap-3">
                <label
                  className={`btn-secondary inline-flex items-center gap-2 ${
                    enviando ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  <Upload size={16} /> Selecionar arquivo
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept={acceptArquivo}
                    disabled={enviando}
                    onChange={handleArquivoChange}
                  />
                </label>
                {arquivo ? (
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText size={16} className="text-accent-primary shrink-0" />
                    <span className="text-sm text-text-primary truncate max-w-[320px]" title={arquivo.name}>
                      {arquivo.name}
                    </span>
                    <span className="text-xs text-text-muted whitespace-nowrap">
                      ({formatarTamanho(arquivo.size)})
                    </span>
                    <button
                      type="button"
                      onClick={limparArquivo}
                      disabled={enviando}
                      className="p-1 rounded hover:bg-bg-muted text-text-muted hover:text-accent-red"
                      title="Remover arquivo"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <span className="text-xs text-text-muted">
                    {tipo === 'XML' ? 'Selecione um arquivo .xml' : 'Selecione um PDF, PNG ou JPG'}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-text-muted break-all">
                Destino: <span className="font-mono">{pastaDestino}</span>
              </p>
              <Button type="submit" disabled={enviando || !arquivo || !competencia}>
                {enviando ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                {enviando ? 'Enviando...' : 'Enviar Documento'}
              </Button>
            </div>
          </form>
        </ShowForPermission>
      </Card>

      <Card title="Documentos Enviados" className="mt-6">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-end gap-3">
            <div className="w-48">
              <Input
                label="Competência"
                type="month"
                value={competenciaLista}
                onChange={(e) => setCompetenciaLista(e.target.value)}
              />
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
          emptyMessage="Nenhum documento enviado nesta competência"
        />
      </Card>
    </Layout>
  );
}
