import { AlertTriangle, Info, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function UsoConsumoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Confirma a exclusão de um registro de uso e consumo."
        icon={<Trash2 size={18} />}
        tone="danger"
      >
        <p>
          Abre pela ação <strong>Excluir</strong> de uma linha, com o título “Excluir Uso/Consumo”.
          Pede confirmação antes de remover o registro selecionado.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Confirmar ou desistir."
        icon={<AlertTriangle size={18} />}
      >
        <HelpItem term="Excluir">
          Remove o registro e a lista é recarregada. Durante a remoção, o botão mostra “Aguarde...”.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem excluir. O mesmo vale para o X ou para clicar fora do popup.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Em caso de erro, uma mensagem é exibida e o registro não é alterado.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
