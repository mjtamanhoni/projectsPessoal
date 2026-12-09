import { ClipboardList, CreditCard, Eye, Info } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function AcompanharDetalhesAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Consulta de uma encomenda no painel do dia."
        icon={<Eye size={18} />}
      >
        <p>
          Abre pela ação <strong>Visualizar</strong>. Reúne os dados do pedido, o pagamento e os itens.
          A única edição possível aqui é a do pagamento.
        </p>
      </HelpSection>

      <HelpSection
        title="Dados gerais"
        description="Identificação e datas."
        icon={<ClipboardList size={18} />}
        tone="neutral"
      >
        <HelpItem term="Pedido e Status">
          Número da encomenda e a situação atual.
        </HelpItem>
        <HelpItem term="Cliente">
          Nome do cliente.
        </HelpItem>
        <HelpItem term="Data e Entrega">
          Datas da encomenda e de entrega.
        </HelpItem>
        <HelpItem term="Valor Total">
          Valor total do pedido.
        </HelpItem>
        <HelpItem term="Observação">
          Exibida quando o pedido tem observação.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Pagamento e itens"
        description="Formas de pagamento e produtos."
        icon={<CreditCard size={18} />}
      >
        <HelpItem term="Pagamento">
          Lista as formas registradas com valor, ou a forma principal. O link Editar abre o popup de
          pagamento para alterar as formas.
        </HelpItem>
        <HelpItem term="Itens">
          Tabela com Produto, Qtd, Vl.Unit. e Vl.Total. Itens personalizados trazem adicionais e
          removidos abaixo do nome.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Ao salvar o pagamento, o painel do dia é recarregado.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
