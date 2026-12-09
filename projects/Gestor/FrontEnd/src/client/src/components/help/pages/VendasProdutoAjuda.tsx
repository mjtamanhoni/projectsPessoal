import { DollarSign, Filter, Package, Receipt, ShoppingCart, Table2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpSection,
} from '@/components/ui/HelpContent';

export function VendasProdutoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista as vendas de produtos e permite cadastrar, receber, imprimir e excluir."
        icon={<ShoppingCart size={18} />}
      >
        <p>
          A tela mostra as vendas dentro do período e da situação filtrados, com o cliente, a data, o
          status de recebimento, a quantidade de itens e o valor total de cada venda.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem o período e a situação das vendas exibidas."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Data inicial / final">
          Limitam a lista pela data da venda. O padrão é o mês corrente.
        </HelpItem>
        <HelpItem term="Situação">
          Alterna entre Abertas, Recebidas e Todas. O padrão é Abertas.
        </HelpItem>
        <HelpItem term="Limpar">
          Remove as datas e volta a situação para Abertas.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Colunas"
        description="Dados apresentados em cada linha."
        icon={<Table2 size={18} />}
        tone="neutral"
      >
        <HelpItem term="# / Cliente / Data">
          Identificador da venda, cliente e data da venda.
        </HelpItem>
        <HelpItem term="Recebida">
          Mostra Sim ou Não conforme o status de recebimento.
        </HelpItem>
        <HelpItem term="Qtd. Itens / Valor Total / Observação">
          Quantidade de itens, valor total em reais e a observação da venda.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Itens expandidos"
        description="Aparecem ao abrir a linha da venda."
        icon={<Package size={18} />}
      >
        <p>
          Ao expandir, os itens da venda são carregados e exibidos com Produto, Qtd., Valor Unit. e
          Valor Total. Sem itens, aparece o aviso de que não há itens.
        </p>
      </HelpSection>

      <HelpSection
        title="Ações e recebimento"
        description="Botões do topo e das linhas."
        icon={<DollarSign size={18} />}
      >
        <HelpItem term="Nova Venda">
          Abre o formulário de cadastro. Requer permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Abrem a edição ou o diálogo de exclusão da venda selecionada.
        </HelpItem>
        <HelpItem term="Receber">
          Aparece apenas em vendas ainda não recebidas e abre o popup de recebimento. Requer permissão
          de baixa em contas a receber.
        </HelpItem>
        <HelpItem term="Cupom">
          Abre o cupom da venda com os dados completos.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Impressão e atualização"
        description="Ações auxiliares da tela."
        icon={<Receipt size={18} />}
        tone="neutral"
      >
        <HelpItem term="Imprimir">
          Gera a impressão da lista filtrada, incluindo os itens de cada venda.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega os dados com os filtros atuais.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
