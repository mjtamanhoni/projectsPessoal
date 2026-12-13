import { useMemo, useState } from 'react';
import { Layout } from '@/components/ui/Layout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { DataTable, createColumnHelper } from '@/components/ui/DataTable';
import { ClienteForm } from '@/components/forms/ClienteForm';
import { useApi } from '@/hooks/useApi';
import { useToast } from '@/context/ToastContext';
import { Spinner } from '@/components/ui/Spinner';
import type { Cliente } from '@/types';
import { ShowForPermission } from '@/components/ui/ShowForPermission';
import { ACAO } from '@/lib/permissions';
import { Plus, RefreshCw, ToggleLeft, ToggleRight } from 'lucide-react';
import { PrintButton } from '@/components/ui/PrintButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { RowActions } from '@/components/ui/RowActions';
import type { RowActionDef } from '@/components/ui/RowActions';
import { PaginaFiltros } from '@/components/ui/PaginaFiltros';
import { passaBusca, passaStatusNumero } from '@/lib/filtros';
import type { FiltroStatus } from '@/lib/filtros';
import api from '@/lib/api';

const columnHelper = createColumnHelper<Cliente & { cnpj_cpf?: string }>();

function enderecoCompleto(c: Cliente & { cnpj_cpf?: string }): string {
  const parts = [c.endereco, c.nr, c.bairro, c.cidade, c.uf].filter(Boolean);
  return parts.length > 0 ? parts.join(', ') : '-';
}

export function Clientes() {
  const { data: clientes, loading, error, create, update, remove, fetchOne, refetch } = useApi<Cliente>('/clientes');
  const [busca, setBusca] = useState('');
  const [filtroStatus, setFiltroStatus] = useState<FiltroStatus>('1');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Cliente | null>(null);
  const [fetchingOne, setFetchingOne] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const { addToast } = useToast();

  const clientesFiltrados = useMemo(
    () =>
      (clientes ?? []).filter(
        (c) => {
          const cli = c as Cliente & { cnpj_cpf?: string };
          return (
            passaStatusNumero(cli.status, filtroStatus) &&
            passaBusca([cli.nome, cli.celular, cli.email, cli.cpf_cnpj || cli.cnpj_cpf, cli.endereco, cli.bairro, cli.cidade], busca)
          );
        },
      ),
    [clientes, filtroStatus, busca],
  );

  const handleToggleStatus = async (cliente: Cliente) => {
    const novoStatus = cliente.status === 1 ? 0 : 1;
    const label = novoStatus === 1 ? 'ativado' : 'inativado';
    try {
      await api.post('/clientes', { ...cliente, id: cliente.id ?? cliente.codigo, status: novoStatus });
      addToast('success', `Cliente ${label} com sucesso`);
      refetch();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao alterar status';
      addToast('error', msg);
    }
  };

  const printColumns = useMemo(() => [
    { header: 'Código', accessor: (row: Record<string, unknown>) => String(row.id ?? row.codigo ?? '') },
    { header: 'Nome', accessor: (row: Record<string, unknown>) => String(row.nome ?? '') },
    { header: 'CPF/CNPJ', accessor: (row: Record<string, unknown>) => String(row.cpf_cnpj ?? (row as Record<string, unknown>).cnpj_cpf ?? '-') },
    { header: 'Celular', accessor: (row: Record<string, unknown>) => String(row.celular ?? '-') },
    { header: 'Email', accessor: (row: Record<string, unknown>) => String(row.email ?? '-') },
    { header: 'Horas/dia', accessor: (row: Record<string, unknown>) => String(row.horas_diarias ?? '-') },
  ], []);

  const columns = [
    columnHelper.accessor((row) => row.id ?? row.codigo, {
      id: 'codigo',
      header: 'Código',
      enableSorting: true,
    }),
    columnHelper.accessor('nome', {
      header: 'Nome',
      enableSorting: true,
    }),
    columnHelper.accessor((row) => row.cpf_cnpj || (row as unknown as { cnpj_cpf?: string }).cnpj_cpf, {
      id: 'cpf_cnpj',
      header: 'CPF/CNPJ',
      cell: (info) => info.getValue() || '-',
    }),
    columnHelper.accessor('celular', {
      header: 'Celular',
      cell: (info) => info.getValue() || '-',
    }),
    columnHelper.display({
      id: 'endereco',
      header: 'Endereço',
      cell: ({ row }) => <span className="truncate block max-w-[250px]" title={enderecoCompleto(row.original)}>{enderecoCompleto(row.original)}</span>,
    }),
    columnHelper.accessor('email', {
      header: 'Email',
      cell: (info) => info.getValue() || '-',
    }),
    columnHelper.accessor('horas_diarias', {
      header: 'Horas/dia',
      cell: (info) => info.getValue() || '-',
    }),
    columnHelper.display({
      id: 'acoes',
      header: '',
      enableColumnFilter: false,
      enableSorting: false,
      size: 60,
      cell: ({ row }) => {
        const cli = row.original;
        const statusLabel = cli.status === 1 ? 'Inativar' : 'Ativar';
        const StatusIcon = cli.status === 1 ? ToggleLeft : ToggleRight;
        const extras: RowActionDef[] = [
          {
            rotulo: statusLabel,
            icone: StatusIcon,
            cor: cli.status === 1 ? '#f59e0b' : '#22c55e',
            onClick: () => handleToggleStatus(cli),
            permissaoRota: '/clientes',
            permissaoAcao: ACAO.EDITAR,
          },
        ];
        return (
          <div className="flex justify-end">
            <RowActions
              rota="/clientes"
              onEdit={() => handleEdit(cli)}
              onDelete={() => setConfirmDelete(cli.id ?? cli.codigo!)}
              extras={extras}
            />
          </div>
        );
      },
    }),
  ];

  const openNew = () => {
    setEditing(null);
    setFormKey((k) => k + 1);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditing(null);
  };

  const handleEdit = async (cliente: Cliente) => {
    const idToFetch = cliente.id || cliente.codigo;
    if (!idToFetch) return;
    setFetchingOne(true);
    setModalOpen(true);
    setEditing(null);
    try {
      const fetched = await fetchOne(idToFetch);
      setEditing(fetched ?? cliente);
    } catch {
      setEditing(cliente);
    } finally {
      setFetchingOne(false);
    }
  };

  const handleSubmit = async (data: Cliente) => {
    try {
      if (editing) {
        await update({ ...data, id: editing.id ?? editing.codigo });
        closeModal();
        addToast('success', 'Cliente atualizado com sucesso');
      } else {
        await create(data);
        setFormKey((k) => k + 1);
        refetch();
        addToast('success', 'Cliente cadastrado com sucesso');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao salvar cliente';
      addToast('error', msg);
    }
  };

  const handleDelete = async () => {
    if (confirmDelete === null) return;
    setDeleting(true);
    try {
      await remove(confirmDelete);
      setConfirmDelete(null);
      addToast('success', 'Cliente excluído com sucesso');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao excluir cliente';
      addToast('error', msg);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Layout>
      <PageHeader title="Clientes" subtitle="Gerencie seus clientes">
        <PrintButton title="Clientes" data={clientesFiltrados} columns={printColumns} />
        <ShowForPermission rota="/clientes" acao={ACAO.INCLUIR}>
          <Button onClick={openNew}>
            <Plus size={18} /> Novo Cliente
          </Button>
        </ShowForPermission>
      </PageHeader>

      <Card>
        <div className="flex items-center justify-end mb-4">
          <button onClick={() => refetch()} className="p-2 rounded-lg border border-border-primary hover:bg-background-hover transition-colors" title="Atualizar">
            <RefreshCw size={18} className="text-text-secondary" />
          </button>
        </div>
        <PaginaFiltros
          busca={{ valor: busca, onChange: setBusca, placeholder: 'Buscar por nome, celular, email ou endereço...' }}
          status={{
            rotulo: 'Status',
            valor: filtroStatus,
            opcoes: [
              { valor: '1', label: 'Ativos' },
              { valor: '0', label: 'Inativos' },
              { valor: 'todos', label: 'Todos' },
            ],
            onChange: (v) => setFiltroStatus(v as FiltroStatus),
          }}
          onLimpar={() => {
            setBusca('');
            setFiltroStatus('1');
          }}
        />
        <DataTable columns={columns} data={clientesFiltrados} loading={loading} error={error} emptyMessage="Nenhum cliente cadastrado" />
      </Card>

      <Modal isOpen={modalOpen} onClose={closeModal} title={editing ? 'Editar Cliente' : 'Novo Cliente'} helpKey="clientes:form">
        {fetchingOne ? (
          <Spinner />
        ) : (
          <ClienteForm
            key={`cliente-form-${editing?.id ?? editing?.codigo ?? `new-${formKey}`}`}
            onSubmit={handleSubmit}
            onCancel={closeModal}
            initial={editing}
          />
        )}
      </Modal>

      <ConfirmDialog
        isOpen={confirmDelete !== null}
        onClose={() => setConfirmDelete(null)}
        onConfirm={handleDelete}
        title="Excluir Cliente"
        message="Tem certeza que deseja excluir este cliente? Esta ação não pode ser desfeita."
        variant="danger"
        confirmLabel="Excluir"
        loading={deleting}
        helpKey="clientes:excluir"
      />
    </Layout>
  );
}
