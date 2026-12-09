import {
  Download,
  FileSpreadsheet,
  Info,
  ListChecks,
  Table2,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function RelatorioFormulariosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista, em modo somente leitura, todos os formulários cadastrados."
        icon={<FileSpreadsheet size={18} />}
      >
        <p>
          A tela mostra a quantidade de formulários e a relação por nome. Serve para conferência e para gerar um
          PDF da listagem.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Não há busca, filtro nem edição aqui. Para incluir ou alterar formulários, use a tela{' '}
          <strong>Formulários</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Lista e contagem"
        description="O que aparece acima e na tabela."
        icon={<Table2 size={18} />}
      >
        <HelpItem term="Contagem">
          O texto “N formulário(s) encontrado(s)” mostra o total da listagem.
        </HelpItem>
        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Coluna</th>
              <th scope="col">O que significa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Nome</td>
              <td>Nome do formulário cadastrado.</td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpNote>
          Lista vazia exibe “Nenhum formulário encontrado” e desabilita a exportação.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Exportar PDF"
        description="Gera a relação para visualizar ou baixar."
        icon={<Download size={18} />}
      >
        <HelpItem term="Exportar PDF">
          Monta o PDF com o título “Relação de Formulários”, a data de emissão e a lista de nomes. O botão fica
          desabilitado quando não há formulários.
        </HelpItem>
        <HelpItem term="Confirmação">
          Depois de gerar, aparece o popup <strong>Visualizar Relatório</strong> para escolher entre visualizar e
          baixar.
        </HelpItem>
        <HelpNote>
          <ListChecks size={14} className="mr-1 inline" />
          O PDF sai exatamente com a lista atual da tela. Confira a contagem antes de exportar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
