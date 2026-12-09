import { ClipboardList, Info, Package, ShoppingCart } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EncomendaFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita uma encomenda."
        icon={<Package size={18} />}
      >
        <p>
          Abre pelo botão <strong>Nova Encomenda</strong> ou pela ação <strong>Editar</strong>. No modo
          de edição os campos e os itens já vêm preenchidos.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados gerais da encomenda."
        icon={<ClipboardList size={18} />}
        tone="neutral"
      >
        <HelpItem term="Cliente *">
          Cliente da encomenda, escolhido no seletor.
        </HelpItem>
        <HelpItem term="Pagamento">
          Abre o popup de pagamento para definir uma ou várias formas. Mostra o total pago e, quando
          falta, o valor restante.
        </HelpItem>
        <HelpItem term="Data da Encomenda *">
          Data do pedido. No cadastro novo vem preenchida com a data atual.
        </HelpItem>
        <HelpItem term="Data de Entrega">
          Data prevista de entrega. É opcional.
        </HelpItem>
        <HelpItem term="Observacao">
          Texto livre com observações do pedido.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Itens e botões"
        description="Produtos da encomenda e como salvar."
        icon={<ShoppingCart size={18} />}
      >
        <HelpItem term="Selecionar Produtos">
          Abre a seleção de produtos e mostra a quantidade de itens já escolhidos. Para mudar
          quantidades, reabra a seleção.
        </HelpItem>
        <HelpItem term="Ícones da linha">
          O primeiro personaliza o produto, incluindo ou removendo itens; o segundo remove o produto
          da encomenda.
        </HelpItem>
        <HelpItem term="Salvar Encomenda">
          Fica bloqueado enquanto não houver pelo menos um item. Grava a encomenda e recarrega a lista.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar e descarta as alterações.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O total da encomenda é a soma dos itens, e o pagamento pode ser dividido em várias formas.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
