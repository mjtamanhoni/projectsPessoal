import { ClipboardList, Eye, Info, Package } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EncomendaDetalhesAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Consulta completa de uma encomenda."
        icon={<Eye size={18} />}
      >
        <p>
          Abre pela ação <strong>Visualizar</strong> do menu da linha. É somente leitura: mostra os
          dados básicos e carrega os detalhes completos enquanto o popup já está aberto.
        </p>
      </HelpSection>

      <HelpSection
        title="Dados exibidos"
        description="Cabeçalho e informações gerais."
        icon={<ClipboardList size={18} />}
        tone="neutral"
      >
        <HelpItem term="Código e Status">
          Número da encomenda e a situação atual.
        </HelpItem>
        <HelpItem term="Datas">
          Data da encomenda e data de entrega.
        </HelpItem>
        <HelpItem term="Cliente">
          Nome do cliente do pedido.
        </HelpItem>
        <HelpItem term="Pagamento">
          Lista as formas registradas com bandeira, valor e troco. Sem pagamentos detalhados, mostra a
          forma principal. Exibe também o total pago.
        </HelpItem>
        <HelpItem term="Observação">
          Texto de observação do pedido, quando houver.
        </HelpItem>
        <HelpItem term="Endereço de Entrega">
          Endereço completo com CEP ou o aviso de retirada no estabelecimento.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Itens e valor"
        description="Produtos e total do pedido."
        icon={<Package size={18} />}
      >
        <HelpItem term="Itens">
          Tabela com Produto, Qtd, Valor Unit. e Total. Itens personalizados mostram adicionais e
          removidos abaixo do nome.
        </HelpItem>
        <HelpItem term="Valor Total">
          Soma dos itens da encomenda, exibida ao final.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Enquanto os itens não carregam, o popup mostra a mensagem de itens não carregados.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
