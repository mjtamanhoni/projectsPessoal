import { ChevronRight, Filter, Info, ListChecks, ShoppingCart } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ComprasInsumoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista e gerencia as compras de insumos."
        icon={<ShoppingCart size={18} />}
      >
        <p>
          A tela mostra as compras com número, fornecedor, data, situação de pagamento, quantidade
          de itens, valor total e observação. Os filtros restringem os registros exibidos.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem o período e a situação das compras."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Período">
          Datas de início e fim aplicadas à data da compra.
        </HelpItem>
        <HelpItem term="Situação">
          Mostra apenas abertas, apenas pagas ou todas. O padrão é Abertas.
        </HelpItem>
        <HelpItem term="Limpar">
          Limpa as datas e volta a situação para Abertas.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Colunas"
        description="Dados exibidos em cada linha."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Expandir">
          A primeira coluna abre ou recolhe os itens da compra.
        </HelpItem>
        <HelpItem term="#">
          Número da compra, com ordenação.
        </HelpItem>
        <HelpItem term="Fornecedor">
          Nome do fornecedor, com ordenação.
        </HelpItem>
        <HelpItem term="Data">
          Data da compra formatada.
        </HelpItem>
        <HelpItem term="Paga">
          Exibe Sim em verde para pagas e Não em vermelho para abertas.
        </HelpItem>
        <HelpItem term="Qtd. Itens">
          Quantidade de itens da compra.
        </HelpItem>
        <HelpItem term="Valor Total">
          Soma dos valores totais dos itens, exibida em moeda.
        </HelpItem>
        <HelpItem term="Observação">
          Texto livre da compra. Sem conteúdo, aparece um traço.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Itens da compra"
        description="Detalhe exibido ao expandir uma linha."
        icon={<ChevronRight size={18} />}
        tone="neutral"
      >
        <p>
          Ao expandir, o sistema carrega os itens da compra, mostrando Insumo, Marca, Qtd., Valor
          Unit. e Valor Total de cada item.
        </p>
      </HelpSection>

      <HelpSection
        title="Ações e botões"
        description="Cadastro, edição e manutenção."
        icon={<ShoppingCart size={18} />}
      >
        <HelpItem term="Nova Compra">
          Abre o popup de cadastro. Aparece conforme a permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Ações de cada linha. Editar abre o popup preenchido; Excluir pede confirmação.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega a lista a partir do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Gera a impressão da lista filtrada, incluindo os itens da compra.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          A impressão só inclui os itens das compras já expandidas.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
