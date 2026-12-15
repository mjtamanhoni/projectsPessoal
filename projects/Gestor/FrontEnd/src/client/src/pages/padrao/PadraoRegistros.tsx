import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Loader2, Plus, RefreshCw, Trash2, Upload } from 'lucide-react';
import { Layout } from '@/components/ui/Layout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ToggleSwitch } from '@/components/ui/ToggleSwitch';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { DataTable, createColumnHelper, type ColumnDef } from '@/components/ui/DataTable';
import { PageHeader } from '@/components/ui/PageHeader';
import { RowActions } from '@/components/ui/RowActions';
import { RegistroSelect } from '@/components/ui/RegistroSelect';
import { ShowForPermission } from '@/components/ui/ShowForPermission';
import { useToast } from '@/context/ToastContext';
import { ACAO } from '@/lib/permissions';
import { getPadraoConfig, type PadraoCampo } from '@/lib/padraoConfig';
import { BotaoMenuCadastrosPadrao } from '@/components/padrao/BotaoMenuCadastrosPadrao';
import {
  formatCurrency,
  formatCurrencyInput,
  fotoUrl,
  parseCurrencyInput,
} from '@/lib/utils';
import api, { getErrorMsg } from '@/lib/api';

type Registro = Record<string, unknown>;

const columnHelper = createColumnHelper<Registro>();

interface PadraoRegistrosProps {
  tabela: string;
}

function textoRegistro(row: Registro | undefined): string {
  if (!row) return '';
  const nome = row.nome ?? row.codigo ?? row.id;
  return nome == null ? '' : String(nome);
}

export function PadraoRegistros({ tabela }: PadraoRegistrosProps) {
  const config = getPadraoConfig(tabela);
  const location = useLocation();
  const { addToast } = useToast();

  const [registros, setRegistros] = useState<Registro[]>([]);
  const [opcoes, setOpcoes] = useState<Record<string, Registro[]>>({});
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [busca, setBusca] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editando, setEditando] = useState<Registro | null>(null);
  const [valores, setValores] = useState<Record<string, unknown>>({});
  const [salvando, setSalvando] = useState(false);
  const [confirmarExclusao, setConfirmarExclusao] = useState<Registro | null>(null);
  const [excluindo, setExcluindo] = useState(false);
  const [enviandoFoto, setEnviandoFoto] = useState(false);
  const [fotoPendente, setFotoPendente] = useState<File | null>(null);
  const [fotoPendenteUrl, setFotoPendenteUrl] = useState('');

  const relacoes = useMemo(
    () => Array.from(new Set((config?.campos ?? []).map((c) => c.relacao).filter(Boolean) as string[])),
    [config],
  );

  const carregar = useCallback(async () => {
    if (!config) return;
    setLoading(true);
    try {
      const respostas = await Promise.all([
        api.get(`/padrao/${config.tabela}`),
        ...relacoes.map((r) => api.get(`/padrao/${r}`)),
      ]);
      const principal = (respostas[0].data ?? []) as Registro[];
      const mapa: Record<string, Registro[]> = {};
      relacoes.forEach((rel, idx) => {
        mapa[rel] = (respostas[idx + 1].data ?? []) as Registro[];
      });
      setRegistros(principal);
      setOpcoes(mapa);
      setErro(null);
    } catch (err: unknown) {
      setErro(getErrorMsg(err, 'Erro ao carregar cadastros padrao'));
    } finally {
      setLoading(false);
    }
  }, [config, relacoes]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const opcoesDaRelacao = useCallback(
    (relacao: string) => {
      const lista = opcoes[relacao] ?? [];
      const pkRel = getPadraoConfig(relacao)?.pk[0] ?? 'id';
      return lista
        .map((row) => ({
          value: Number(row[pkRel]),
          label: textoRegistro(row) || `#${String(row[pkRel])}`,
          sub: typeof row.codigo === 'string' ? row.codigo : undefined,
        }))
        .filter((o) => Number.isFinite(o.value));
    },
    [opcoes],
  );

  const exibirValor = useCallback(
    (campo: PadraoCampo, row: Registro): string => {
      const valor = row[campo.name];
      if (campo.tipo === 'boolean') return valor ? 'Sim' : 'Nao';
      if (campo.relacao) {
        if (valor == null || valor === '') return '-';
        const pkRel = getPadraoConfig(campo.relacao)?.pk[0] ?? 'id';
        const encontrado = (opcoes[campo.relacao] ?? []).find((r) => Number(r[pkRel]) === Number(valor));
        return encontrado ? textoRegistro(encontrado) : String(valor);
      }
      if (valor == null || valor === '') return '-';
      if (campo.tipo === 'currency') {
        const n = Number(valor);
        return Number.isFinite(n) ? formatCurrency(n) : String(valor);
      }
      if (campo.tipo === 'number') {
        const n = Number(valor);
        return Number.isFinite(n) ? n.toLocaleString('pt-BR', { maximumFractionDigits: 4 }) : String(valor);
      }
      return String(valor);
    },
    [opcoes],
  );

  const registrosFiltrados = useMemo(() => {
    if (!config) return [];
    const termo = busca.trim().toLowerCase();
    if (!termo) return registros;
    return registros.filter((row) =>
      config.colunas.some((col) => {
        const campo = config.campos.find((c) => c.name === col);
        if (!campo) return false;
        return exibirValor(campo, row).toLowerCase().includes(termo);
      }),
    );
  }, [config, registros, busca, exibirValor]);

  const abrirNovo = () => {
    if (!config) return;
    const iniciais: Record<string, unknown> = {};
    for (const campo of config.campos) {
      if (campo.somenteTabela) continue;
      if (campo.tipo === 'boolean') iniciais[campo.name] = campo.padrao ?? false;
      else if (campo.tipo === 'currency') {
        const valor = Number(campo.padrao ?? 0);
        iniciais[campo.name] = formatCurrencyInput(String(Math.round(valor * 100)));
      } else if (campo.padrao !== undefined) iniciais[campo.name] = campo.padrao;
      else iniciais[campo.name] = '';
    }
    setEditando(null);
    setValores(iniciais);
    setFotoPendente(null);
    setModalOpen(true);
  };

  const abrirEdicao = (row: Registro) => {
    if (!config) return;
    const iniciais: Record<string, unknown> = {};
    for (const campo of config.campos) {
      if (campo.somenteTabela) continue;
      if (campo.tipo === 'currency') {
        const valor = Number(row[campo.name] ?? 0);
        iniciais[campo.name] = formatCurrencyInput(String(Math.round(valor * 100)));
        continue;
      }
      iniciais[campo.name] = row[campo.name] ?? (campo.tipo === 'boolean' ? false : '');
    }
    setEditando(row);
    setValores(iniciais);
    setFotoPendente(null);
    setModalOpen(true);
  };

  const fecharModal = () => {
    setModalOpen(false);
    setEditando(null);
    setValores({});
    setFotoPendente(null);
  };

  const alterarValor = (campo: PadraoCampo, valor: unknown) => {
    setValores((prev) => ({ ...prev, [campo.name]: valor }));
  };

  useEffect(() => {
    if (!fotoPendente) {
      setFotoPendenteUrl('');
      return;
    }
    const url = URL.createObjectURL(fotoPendente);
    setFotoPendenteUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [fotoPendente]);

  const salvar = async () => {
    if (!config) return;
    const payload: Record<string, unknown> = {};

    for (const campo of config.campos) {
      if (campo.somenteTabela) continue;
      const bruto = valores[campo.name];
      if (campo.tipo === 'boolean') {
        payload[campo.name] = Boolean(bruto);
        continue;
      }
      if (bruto === '' || bruto === null || bruto === undefined) {
        if (campo.required) {
          addToast('error', `Preencha o campo ${campo.label.replace(' *', '')}`);
          return;
        }
        payload[campo.name] = null;
        continue;
      }
      if (campo.tipo === 'currency') {
        payload[campo.name] = parseCurrencyInput(String(bruto));
        continue;
      }
      payload[campo.name] = campo.tipo === 'number' ? Number(bruto) : bruto;
    }

    if (editando && config.serial) {
      const pk = config.pk[0] ?? 'id';
      payload[pk] = Number(editando[pk]);
    }

    setSalvando(true);
    try {
      const resp = await api.post(`/padrao/${config.tabela}`, payload);
      const ids = (resp.data as { ids?: number[] }).ids ?? [];
      const novoId = ids[0];

      if (!editando && fotoPendente && novoId) {
        try {
          const dataUrl = await lerArquivoBase64(fotoPendente);
          const novaFoto = await postarFoto(novoId, dataUrl);
          if (novaFoto) addToast('success', 'Registro cadastrado e foto enviada com sucesso');
          else addToast('success', 'Registro cadastrado com sucesso');
        } catch {
          addToast(
            'error',
            'Registro cadastrado, mas o envio da foto falhou. Reabra o registro para tentar novamente.',
          );
        }
      } else {
        addToast('success', editando ? 'Registro atualizado com sucesso' : 'Registro cadastrado com sucesso');
      }

      fecharModal();
      carregar();
    } catch (err: unknown) {
      addToast('error', getErrorMsg(err, 'Erro ao salvar registro'));
    } finally {
      setSalvando(false);
    }
  };

  const excluir = async () => {
    if (!config || !confirmarExclusao) return;
    const params: Record<string, unknown> = {};
    if (config.serial) {
      const pk = config.pk[0] ?? 'id';
      params[pk] = Number(confirmarExclusao[pk]);
    } else {
      for (const pk of config.pk) {
        params[pk] = confirmarExclusao[pk];
      }
    }

    setExcluindo(true);
    try {
      await api.delete(`/padrao/${config.tabela}`, { params });
      addToast('success', 'Registro excluido com sucesso');
      setConfirmarExclusao(null);
      carregar();
    } catch (err: unknown) {
      addToast('error', getErrorMsg(err, 'Erro ao excluir registro'));
    } finally {
      setExcluindo(false);
    }
  };

  const lerArquivoBase64 = (arquivo: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ''));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(arquivo);
    });

  const postarFoto = async (id: number, dataUrl: string) => {
    const resp = await api.post('/padrao/produto-venda/foto', { id, foto: dataUrl });
    return (resp.data as { foto?: string }).foto ?? '';
  };

  // Valida o arquivo e devolve o dataURL pronto para envio (ou null se
  // o usuario cancelar/arquivo invalido).
  const prepararArquivoFoto = async (arquivo: File): Promise<string | null> => {
    if (!arquivo.type.startsWith('image/')) {
      addToast('error', 'Selecione um arquivo de imagem');
      return null;
    }
    if (arquivo.size > 7 * 1024 * 1024) {
      addToast('error', 'Imagem muito grande (max. 7MB)');
      return null;
    }

    try {
      const dataUrl = await lerArquivoBase64(arquivo);
      const dimensoes = await new Promise<{ largura: number; altura: number }>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve({ largura: img.naturalWidth, altura: img.naturalHeight });
        img.onerror = () => reject(new Error('Imagem invalida'));
        img.src = dataUrl;
      });

      if (Math.min(dimensoes.largura, dimensoes.altura) < 1600) {
        const continuar = window.confirm(
          `A imagem tem ${dimensoes.largura}x${dimensoes.altura} pixels. O ideal e pelo menos 1600x1600; abaixo disso a qualidade pode ficar ruim. Deseja continuar?`,
        );
        if (!continuar) return null;
      }
      return dataUrl;
    } catch {
      addToast('error', 'Nao foi possivel ler a imagem');
      return null;
    }
  };

  const selecionarFoto = async (arquivo: File) => {
    if (!config) return;
    const dataUrl = await prepararArquivoFoto(arquivo);
    if (!dataUrl) return;

    if (!editando) {
      setFotoPendente(arquivo);
      return;
    }

    setEnviandoFoto(true);
    try {
      const novaFoto = await postarFoto(Number(editando[config.pk[0] ?? 'id']), dataUrl);
      if (novaFoto) setValores((prev) => ({ ...prev, foto: novaFoto }));
      addToast('success', 'Foto enviada e salva com sucesso');
    } catch (err: unknown) {
      addToast('error', getErrorMsg(err, 'Erro ao enviar a foto'));
    } finally {
      setEnviandoFoto(false);
    }
  };

  const removerFoto = async () => {
    if (!config) return;
    if (!editando) {
      setFotoPendente(null);
      return;
    }
    setEnviandoFoto(true);
    try {
      await api.post('/padrao/produto-venda/foto', { id: Number(editando[config.pk[0] ?? 'id']), foto: '' });
      setValores((prev) => ({ ...prev, foto: '' }));
      addToast('success', 'Foto removida com sucesso');
    } catch (err: unknown) {
      addToast('error', getErrorMsg(err, 'Erro ao remover a foto'));
    } finally {
      setEnviandoFoto(false);
    }
  };

  const colunas = useMemo<ColumnDef<Registro>[]>(() => {
    if (!config) return [];
    const lista: ColumnDef<Registro>[] = config.campos
      .filter((campo) => config.colunas.includes(campo.name))
      .map((campo) =>
        columnHelper.accessor((row) => row[campo.name], {
          id: campo.name,
          header: campo.label.replace(' *', ''),
          enableSorting: true,
          cell: (info) => <span>{exibirValor(campo, info.row.original)}</span>,
        }),
      );

    lista.push(
      columnHelper.display({
        id: 'acoes',
        header: '',
        enableSorting: false,
        size: 60,
        cell: ({ row }) => (
          <div className="flex justify-end">
            <RowActions
              rota={location.pathname}
              onEdit={() => abrirEdicao(row.original)}
              onDelete={() => setConfirmarExclusao(row.original)}
            />
          </div>
        ),
      }),
    );

    return lista;
  }, [config, exibirValor, location.pathname]);

  if (!config) {
    return (
      <Layout>
        <PageHeader title="Cadastros Padrao">
          <BotaoMenuCadastrosPadrao />
        </PageHeader>
        <Card>
          <p className="text-accent-red">Tabela padrao desconhecida: {tabela}</p>
        </Card>
      </Layout>
    );
  }

  const renderCampo = (campo: PadraoCampo) => {
    if (campo.tipo === 'boolean') {
      return (
        <div key={campo.name} className="space-y-1.5">
          <label className="label-field">{campo.label.replace(' *', '')}</label>
          <div className="flex h-[46px] items-center">
            <ToggleSwitch
              checked={Boolean(valores[campo.name])}
              onChange={(checked) => alterarValor(campo, checked)}
              label={campo.label.replace(' *', '')}
            />
          </div>
        </div>
      );
    }

    if (campo.tipo === 'select') {
      if (campo.relacao) {
        const selecionado = valores[campo.name];
        return (
          <div key={campo.name} className="space-y-1.5">
            <label className="label-field">{campo.label}</label>
            <RegistroSelect<number>
              value={selecionado == null || selecionado === '' ? null : Number(selecionado)}
              onChange={(v) => alterarValor(campo, v)}
              onClear={campo.required ? undefined : () => alterarValor(campo, null)}
              options={opcoesDaRelacao(campo.relacao)}
              title={campo.label}
              placeholder="Selecione..."
            />
          </div>
        );
      }

      return (
        <div key={campo.name} className="space-y-1.5">
          <label className="label-field">{campo.label}</label>
          <RegistroSelect<string>
            value={valores[campo.name] == null ? null : String(valores[campo.name])}
            onChange={(v) => alterarValor(campo, v)}
            options={(campo.options ?? []).map((o) => ({ value: String(o.value), label: o.label }))}
            title={campo.label}
            placeholder="Selecione..."
          />
        </div>
      );
    }

    if (campo.tipo === 'textarea') {
      return (
        <div key={campo.name} className="space-y-1.5">
          <label className="label-field">{campo.label}</label>
          <textarea
            className="input-field"
            rows={3}
            value={String(valores[campo.name] ?? '')}
            onChange={(e) => alterarValor(campo, e.target.value)}
          />
        </div>
      );
    }

    if (campo.tipo === 'currency') {
      return (
        <div key={campo.name} className="space-y-1.5">
          <label className="label-field">{campo.label}</label>
          <input
            className="input-field"
            inputMode="numeric"
            placeholder="0,00"
            value={String(valores[campo.name] ?? '')}
            onChange={(e) => alterarValor(campo, formatCurrencyInput(e.target.value))}
          />
        </div>
      );
    }

    if (campo.tipo === 'foto') {
      const foto = valores[campo.name] ? String(valores[campo.name]) : '';
      const preview = foto.replace(/-original\.(jpe?g|png|webp)$/i, '-miniatura.$1');
      const previewSrc =
        !editando && fotoPendenteUrl
          ? fotoPendenteUrl
          : foto
            ? foto.startsWith('http') || foto.startsWith('/')
              ? foto
              : fotoUrl(preview)
            : '';
      return (
        <div key={campo.name} className="space-y-2">
          <label className="label-field">{campo.label}</label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              className="input-field flex-1"
              value={foto}
              onChange={(e) => alterarValor(campo, e.target.value)}
              placeholder="Caminho da foto no servidor"
            />
            <div className="flex items-center gap-2">
              <label
                className={`btn-secondary inline-flex items-center gap-2 ${
                  enviandoFoto ? 'opacity-50 pointer-events-none' : 'cursor-pointer'
                }`}
                title={editando ? 'Selecionar e enviar foto' : 'Selecionar foto (enviada ao salvar)'}
              >
                {enviandoFoto ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                {enviandoFoto ? 'Enviando...' : 'Selecionar foto'}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={enviandoFoto}
                  onChange={(e) => {
                    const arquivo = e.target.files?.[0];
                    e.target.value = '';
                    if (arquivo) selecionarFoto(arquivo);
                  }}
                />
              </label>
              {(foto && editando) || (!editando && fotoPendente) ? (
                <button
                  type="button"
                  className="btn-secondary inline-flex items-center gap-2"
                  onClick={removerFoto}
                  disabled={enviandoFoto}
                >
                  <Trash2 size={16} /> Remover
                </button>
              ) : null}
            </div>
          </div>
          {!editando && (
            <p className="text-xs text-text-muted">
              {fotoPendente
                ? 'A foto sera enviada ao salvar o produto.'
                : 'Selecione uma foto; ela sera enviada ao salvar o produto.'}
            </p>
          )}
          {previewSrc && (
            <img
              src={previewSrc}
              alt="Previa da foto"
              className="h-28 w-28 rounded-lg border border-border-subtle object-cover"
            />
          )}
        </div>
      );
    }

    return (
      <Input
        key={campo.name}
        label={campo.label}
        type={campo.tipo === 'number' ? 'number' : 'text'}
        step={campo.step}
        value={String(valores[campo.name] ?? '')}
        onChange={(e) => alterarValor(campo, e.target.value)}
      />
    );
  };

  return (
    <Layout>
      <PageHeader title={config.titulo} subtitle={config.subtitulo}>
        <BotaoMenuCadastrosPadrao />
        <ShowForPermission rota={location.pathname} acao={ACAO.INCLUIR}>
          <Button onClick={abrirNovo}>
            <Plus size={18} /> Novo
          </Button>
        </ShowForPermission>
      </PageHeader>

      <Card>
        <div className="flex items-center justify-between gap-3 mb-4">
          <input
            className="input-field max-w-sm"
            placeholder="Buscar..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <button
            onClick={() => carregar()}
            className="p-2 rounded-lg border border-border-primary hover:bg-background-hover transition-colors"
            title="Atualizar"
          >
            <RefreshCw size={18} className="text-text-secondary" />
          </button>
        </div>

        <DataTable
          columns={colunas}
          data={registrosFiltrados}
          loading={loading}
          error={erro}
          emptyMessage="Nenhum registro padrao cadastrado"
        />
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={fecharModal}
        title={editando ? `Editar ${config.titulo}` : `Novo ${config.titulo}`}
        maxWidth="max-w-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {config.campos.filter((campo) => !campo.somenteTabela).map((campo) => (
            <div key={campo.name} className={campo.largura === 'full' ? 'md:col-span-2' : ''}>
              {renderCampo(campo)}
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-3 pt-6">
          <button type="button" onClick={fecharModal} className="btn-secondary" disabled={salvando}>
            Cancelar
          </button>
          <button type="button" onClick={salvar} className="btn-primary" disabled={salvando}>
            {salvando ? 'Salvando...' : 'Salvar'}
          </button>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmarExclusao !== null}
        onClose={() => setConfirmarExclusao(null)}
        onConfirm={excluir}
        title="Excluir registro"
        message="Tem certeza que deseja excluir este registro padrao?"
        variant="danger"
        confirmLabel="Excluir"
        loading={excluindo}
      />
    </Layout>
  );
}

export default PadraoRegistros;
