import { Edit2, Info, ListChecks, Package, Plus, RefreshCw } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EstoqueProdutoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista e gerencia os registros de estoque de produtos fabricados."
        icon={<Package size={18} />}
      >
        <p>
          A tela mostra cada movimento de estoque de produto fabricado com o código, o produto, a
          quantidade e a data da última atualização. Os registros são carregados do servidor e exibidos
          em tabela.
        </p>
      </HelpSection>

      <HelpSection
        title="Colunas"
        description="Dados exibidos em cada linha."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Código">
          Identificador do registro, com ordenação.
        </HelpItem>
        <HelpItem term="Produto">
          Nome do produto fabricado vinculado ao movimento, com ordenação.
        </HelpItem>
        <HelpItem term="Quantidade">
          Quantidade em estoque, formatada com as casas decimais configuradas e separador de vírgula.
          Sem valor, aparece um traço.
        </HelpItem>
        <HelpItem term="Data Atualização">
          Data da última atualização, formatada. A coluna permite ordenação.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações da linha"
        description="Edição e exclusão de cada registro."
        icon={<Edit2 size={18} />}
      >
        <HelpItem term="Editar">
          Busca o registro atualizado no servidor e abre o popup de edição preenchido.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão do registro selecionado.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões do topo"
        description="Cadastro, atualização e impressão."
        icon={<Plus size={18} />}
      >
        <HelpItem term="Novo Movimento">
          Abre o popup de cadastro. O botão aparece conforme a permissão de inclusão.
        </HelpItem>
        <HelpItem term="Atualizar">
          <RefreshCw size={14} className="mr-1 inline" />
          Recarrega a lista a partir do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Gera a impressão da lista com Código, Produto, Quantidade e Data Atualização.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Esta tela não possui filtros; a lista exibe todos os registros retornados pelo servidor.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
