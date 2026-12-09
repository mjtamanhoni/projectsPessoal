import { AlertTriangle, Info, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function CompraInsumoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Confirma a exclusão de uma compra de insumos."
        icon={<Trash2 size={18} />}
        tone="danger"
      >
        <p>
          Abre pela ação <strong>Excluir</strong> de uma linha. Pede confirmação antes de remover a
          compra selecionada.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Confirmar ou desistir."
        icon={<AlertTriangle size={18} />}
      >
        <HelpItem term="Excluir">
          Remove a compra. A ação não pode ser feita novamente.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem excluir.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Em caso de erro, uma mensagem é exibida e a compra não é removida.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
