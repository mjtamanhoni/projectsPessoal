import { AlertTriangle, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ProdutoFabricadoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta confirmação"
        description="Confirma a exclusão de um produto fabricado."
        icon={<Trash2 size={18} />}
        tone="neutral"
      >
        <p>
          Abre pela ação de excluir na linha do produto. O diálogo mostra o aviso de que a ação não pode
          ser desfeita.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões e efeito"
        description="Como confirmar ou desistir."
        icon={<AlertTriangle size={18} />}
      >
        <HelpItem term="Excluir">
          Remove o produto e recarrega a lista. Durante o processo o botão fica em carregamento.
        </HelpItem>
        <HelpItem term="Fechar / Cancelar">
          Fecha o diálogo sem excluir nada.
        </HelpItem>
        <HelpNote>
          A exclusão é definitiva. Em caso de erro, uma mensagem é exibida e o produto permanece na
          lista.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
