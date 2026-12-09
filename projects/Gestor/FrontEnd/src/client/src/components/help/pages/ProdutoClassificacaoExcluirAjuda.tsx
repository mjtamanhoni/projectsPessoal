import { AlertTriangle, Info, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ProdutoClassificacaoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Confirma a exclusão de uma classificação."
        icon={<Trash2 size={18} />}
        tone="danger"
      >
        <p>
          Abre pela ação <strong>Excluir</strong> de uma linha. Pede confirmação antes de remover a
          classificação selecionada.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Confirmar ou desistir."
        icon={<AlertTriangle size={18} />}
      >
        <HelpItem term="Excluir">
          Remove a classificação.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem excluir.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Em caso de erro, uma mensagem é exibida e a classificação não é removida.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
