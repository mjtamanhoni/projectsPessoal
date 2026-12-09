import { Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ProdutoVendaItemFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um item de um produto de venda."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Adicionar</strong> dentro dos itens do produto ou pela ação de
          editar do item. Campos com asterisco (*) são obrigatórios.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do item."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Adicional de preço">
          Opcional. Mostra apenas adicionais ativos. Ao escolher, preenche o Nome e define o preço da
          adição; sem escolha, a adição é gratuita (R$ 0,00).
        </HelpItem>
        <HelpItem term="Nome *">
          Nome do item, como Pão, Bife ou Queijo. Máximo de 200 caracteres.
        </HelpItem>
        <HelpItem term="Pode ser removido">
          Marcado, o item pode ser retirado do produto pelo cliente.
        </HelpItem>
        <HelpItem term="Pode ser adicionado">
          Marcado, o item pode ser acrescentado ao produto pelo cliente.
        </HelpItem>
        <HelpItem term="Ordem *">
          Número inteiro maior ou igual a zero que define a ordem de exibição. Novos itens começam com
          a próxima ordem disponível.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava o item. A lista de itens do produto é recarregada.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar. Alterações da edição são descartadas.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O preço da adição vem sempre do adicional escolhido; não é digitado neste popup.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
