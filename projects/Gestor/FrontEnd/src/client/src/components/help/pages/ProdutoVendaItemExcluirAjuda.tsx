import { AlertTriangle, Info, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ProdutoVendaItemExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Pede a confirmação para excluir um item do produto de venda."
        icon={<Trash2 size={18} />}
      >
        <p>
          Abre pelo ícone de excluir na tabela de itens, dentro da linha expandida do produto. O item
          só é removido após a confirmação.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como confirmar ou desistir."
        icon={<Trash2 size={18} />}
        tone="neutral"
      >
        <HelpItem term="Excluir">
          Confirma a exclusão. A lista de itens é recarregada.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem excluir. O mesmo vale para o X ou clicar fora.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Atenção"
        description="A exclusão não pode ser desfeita."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="Sem desfazer">
          Depois de confirmar, o item é removido definitivamente deste produto.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Para tirar o item das opções sem excluir o cadastro, desmarque os campos de remover e
          adicionar pela edição.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
