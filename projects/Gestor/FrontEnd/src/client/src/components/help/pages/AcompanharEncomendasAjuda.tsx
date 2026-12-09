import { Calendar, CheckCircle, ClipboardList, FileText, Info, ListChecks } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function AcompanharEncomendasAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Painel de acompanhamento dos pedidos do dia."
        icon={<ClipboardList size={18} />}
      >
        <p>
          Mostra as encomendas de uma data, com totais do dia e ações rápidas por pedido. Enquanto a
          tela está aberta, o timer de inatividade fica pausado.
        </p>
      </HelpSection>

      <HelpSection
        title="Data, atualização e loja"
        description="Controles do topo."
        icon={<Calendar size={18} />}
        tone="neutral"
      >
        <HelpItem term="Data">
          Filtra as encomendas pela data da encomenda. O padrão é o dia atual.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega os dados na hora. Com atualização automática ativa, a tela verifica o servidor no
          intervalo configurado e recarrega quando há novidade.
        </HelpItem>
        <HelpItem term="Abrir / Fechar Loja">
          Alterna se a empresa aceita encomendas. Fechar Loja fica em vermelho; a mudança é gravada na
          empresa.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Indicadores e lista"
        description="Totais do dia e colunas."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Pedidos do Dia / Cancelados">
          Contam o total de pedidos da data e quantos estão cancelados.
        </HelpItem>
        <HelpItem term="Colunas">
          Cliente, Data/Hora, Qtd., Valor Total e Avaliação em estrelas, além da coluna de ações.
        </HelpItem>
        <HelpItem term="Ordem e destaque">
          Pedidos em aberto aparecem primeiro, depois os entregues e por último os cancelados. Linhas
          canceladas ficam destacadas em vermelho.
        </HelpItem>
        <HelpItem term="Expandir">
          Carrega itens, endereço de entrega, formas de pagamento e a avaliação do cliente, quando
          existirem.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações por pedido"
        description="Botões da coluna de ações."
        icon={<CheckCircle size={18} />}
        tone="neutral"
      >
        <HelpItem term="Entregar">
          Marca o pedido como entregue. Se necessário, avança automaticamente por Finalizado e Saiu p/
          Entrega antes de chegar a Entregue.
        </HelpItem>
        <HelpItem term="Cancelar">
          Move o pedido para Cancelada. Entregar e Cancelar somem quando a encomenda já está entregue
          ou cancelada.
        </HelpItem>
        <HelpItem term="Reimprimir">
          Envia o cupom da encomenda para a impressora térmica configurada. Sem impressora
          configurada, mostra um aviso.
        </HelpItem>
        <HelpItem term="Cupom">
          Aparece quando o pedido já tem venda e abre o cupom da venda.
        </HelpItem>
        <HelpItem term="Visualizar">
          Abre os detalhes da encomenda.
        </HelpItem>
        <HelpItem term="Maps">
          No endereço expandido, o link abre o local no Google Maps quando há latitude e longitude e a
          entrega não é retirada no estabelecimento.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Pedidos ainda não impressos podem ser impressos automaticamente ao aparecerem no painel,
          quando a impressora está configurada.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Relatórios"
        description="Menu de relatórios do dia."
        icon={<FileText size={18} />}
        tone="neutral"
      >
        <HelpItem term="Relatório Sintético">
          Resumo de vendas do dia.
        </HelpItem>
        <HelpItem term="Analítico por Produtos">
          Produtos vendidos no dia.
        </HelpItem>
        <HelpItem term="Analítico por Cliente">
          Vendas agrupadas por cliente.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
