import {
  Boxes,
  Calculator,
  Filter,
  Info,
  ListChecks,
  Package,
  RefreshCw,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ProdutosFabricadosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Cadastra e gerencia os produtos fabricados, com receita, adicionais e custos."
        icon={<Package size={18} />}
      >
        <p>
          A lista mostra os produtos fabricados. Cada linha pode ser expandida para ver os ingredientes
          da receita e marcar os adicionais disponíveis para o produto.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem quais produtos aparecem na lista."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Busca">
          Busca por nome do produto. O botão Limpar apaga a busca e volta o status para Ativos.
        </HelpItem>
        <HelpItem term="Status">
          Filtra por Ativos, Inativos ou Todos. O padrão é Ativos.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega a lista de produtos do servidor.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Colunas"
        description="Informações exibidas em cada produto."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Código / Nome / Unidade">
          Identificação do produto e a unidade de medida usada no rendimento.
        </HelpItem>
        <HelpItem term="Rendimento">
          Quantidade produzida, exibida com até seis casas decimais.
        </HelpItem>
        <HelpItem term="Custo Unitario">
          Custo por unidade, exibido com seis casas decimais.
        </HelpItem>
        <HelpItem term="Margem (%) / Venda Sugerido">
          Percentual de lucro e o preço sugerido calculado sobre o custo.
        </HelpItem>
        <HelpItem term="Preco">
          Preço usado nos cards de venda e encomenda.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Linha expandida: ingredientes"
        description="Receita do produto."
        icon={<Boxes size={18} />}
        tone="neutral"
      >
        <p>
          Ao expandir a linha aparecem os ingredientes com Cód, Insumo, Un, Quantidade, Custo Med. e
          Valor Gasto. Insumos inativos aparecem tachados e marcados como Inativo.
        </p>
        <HelpItem term="Adicionar / Editar / Excluir">
          O botão Adicionar inclui um ingrediente; os ícones de cada linha editam ou excluem o
          ingrediente. As ações respeitam as permissões da rota.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega os ingredientes daquele produto sem fechar a linha.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Linha expandida: adicionais"
        description="Adicionais vinculados ao produto."
        icon={<Boxes size={18} />}
      >
        <p>
          A seção Adicionais do Produto lista os adicionais ativos com nome e preço. Marcar ou
          desmarcar a caixa salva o vínculo na hora.
        </p>
      </HelpSection>

      <HelpSection
        title="Cálculo e ações extras"
        description="Como os custos são atualizados."
        icon={<Calculator size={18} />}
        tone="neutral"
      >
        <p>
          Ao salvar ou excluir um ingrediente, o produto é recalculado: soma-se o custo dos insumos ao
          custo adicional unitário das fabricações e aplica-se a margem para chegar ao Venda Sugerido.
        </p>
        <HelpItem term="Imprimir">
          Imprime a lista filtrada, incluindo os ingredientes de cada produto.
        </HelpItem>
        <HelpItem term="Novo Produto">
          Abre o formulário de cadastro de produto fabricado.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          <RefreshCw size={14} className="mx-1 inline" />
          O recálculo só ocorre após alterações de ingredientes; mudanças de adicionais não recalculam
          o custo automaticamente.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
