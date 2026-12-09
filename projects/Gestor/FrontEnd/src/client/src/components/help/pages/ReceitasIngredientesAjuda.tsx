import {
  Filter,
  Info,
  ListChecks,
  RefreshCw,
  Table2,
  Utensils,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ReceitasIngredientesAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Gerencia todos os ingredientes de receitas dos produtos fabricados."
        icon={<Utensils size={18} />}
      >
        <p>
          A lista reúne os vínculos entre produtos fabricados e insumos, com a quantidade de cada
          ingrediente. Diferente da tela de produtos, aqui todos os ingredientes aparecem juntos.
        </p>
      </HelpSection>

      <HelpSection
        title="Colunas"
        description="Informações exibidas em cada ingrediente."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Código / Insumo">
          Identificação do ingrediente e o nome do insumo. Insumos inativos aparecem tachados e
          marcados como Inativo.
        </HelpItem>
        <HelpItem term="Quantidade">
          Quantidade do insumo na receita, exibida com seis casas decimais.
        </HelpItem>
        <HelpItem term="Cod. Produto">
          Código do produto fabricado ao qual o ingrediente pertence.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações e botões"
        description="Operações disponíveis na tela."
        icon={<Filter size={18} />}
      >
        <HelpItem term="Novo Ingrediente">
          Abre o formulário de cadastro. Só aparece conforme a permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Os ícones de cada linha editam ou excluem o ingrediente. O botão de excluir abre uma
          confirmação.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega a lista de ingredientes do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Imprime a lista com Código, Insumo, Quantidade e Cod. Produto.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Observações"
        description="Pontos importantes."
        icon={<Table2 size={18} />}
        tone="neutral"
      >
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          <RefreshCw size={14} className="mx-1 inline" />
          Esta tela não possui filtro de busca ou status; a lista mostra todos os ingredientes
          cadastrados. A lista vazia exibe a mensagem de nenhum ingrediente cadastrado.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
