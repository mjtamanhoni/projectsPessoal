import { Download, Info, ListChecks, Table2, Truck } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function RelatorioFornecedoresAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista, em modo somente leitura, os fornecedores cadastrados."
        icon={<Truck size={18} />}
      >
        <p>
          A tela mostra a quantidade de fornecedores e a relação com telefone, celular e e-mail, com opção de
          gerar um PDF da listagem.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Não há busca, filtro nem edição aqui. Para incluir ou alterar fornecedores, use a tela{' '}
          <strong>Fornecedores</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Lista e contagem"
        description="O que aparece acima e na tabela."
        icon={<Table2 size={18} />}
      >
        <HelpItem term="Contagem">
          O texto “N fornecedor(es) encontrado(s)” mostra o total da listagem.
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
              <td>Nome do fornecedor.</td>
            </tr>
            <tr>
              <td>Telefone</td>
              <td>Telefone fixo. Sem telefone, aparece “-”.</td>
            </tr>
            <tr>
              <td>Celular</td>
              <td>Celular. Sem celular, aparece “-”.</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>E-mail. Sem e-mail, aparece “-”.</td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpNote>
          Lista vazia exibe “Nenhum fornecedor encontrado” e desabilita a exportação.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Exportar PDF"
        description="Gera a relação para visualizar ou baixar."
        icon={<Download size={18} />}
      >
        <HelpItem term="Exportar PDF">
          Monta o PDF com o título “Relação de Fornecedores”, a data de emissão e as colunas Nome, Telefone,
          Celular e Email. O botão fica desabilitado quando não há fornecedores.
        </HelpItem>
        <HelpItem term="Confirmação">
          Depois de gerar, aparece o popup <strong>Visualizar Relatório</strong> para escolher entre visualizar
          e baixar.
        </HelpItem>
        <HelpNote>
          <ListChecks size={14} className="mr-1 inline" />
          O PDF sai exatamente com a lista atual da tela. Confira a contagem antes de exportar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
