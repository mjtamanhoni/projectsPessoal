import { AlertTriangle, Info, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function PerdaProdutoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Confirma a exclusão de uma perda de produto fabricado."
        icon={<Trash2 size={18} />}
        tone="danger"
      >
        <p>
          Abre pela ação <strong>Excluir</strong> de uma linha, com o título “Excluir Perda”. Pede
          confirmação antes de remover a perda selecionada.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Confirmar ou desistir."
        icon={<AlertTriangle size={18} />}
      >
        <HelpItem term="Excluir">
          Remove a perda e a lista é recarregada. Durante a remoção, o botão mostra “Aguarde...”.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem excluir. O mesmo vale para o X ou para clicar fora do popup.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Em caso de erro, uma mensagem é exibida e a perda não é alterada.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
