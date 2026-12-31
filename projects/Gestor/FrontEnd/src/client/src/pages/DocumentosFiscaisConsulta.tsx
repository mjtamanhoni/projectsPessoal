import { Layout } from '@/components/ui/Layout';
import { PageHeader } from '@/components/ui/PageHeader';
import { DocumentosFiscaisLista } from '@/components/documentosFiscais/DocumentosFiscaisLista';

export function DocumentosFiscaisConsulta() {
  return (
    <Layout>
      <PageHeader
        title="Documentos Fiscais - Consulta"
        subtitle="Visualização e download dos documentos fiscais enviados"
      />
      <DocumentosFiscaisLista permitirExcluir={false} />
    </Layout>
  );
}
