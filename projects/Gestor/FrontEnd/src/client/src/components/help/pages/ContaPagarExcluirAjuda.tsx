import { AlertTriangle, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ContaPagarExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Pede a confirmação para excluir uma conta a pagar."
        icon={<Trash2 size={18} />}
      >
        <p>
          Abre pela ação <strong>Excluir</strong> no menu da linha, disponível apenas para contas ainda não
          pagas.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como confirmar ou desistir."
        icon={<Trash2 size={18} />}
        tone="neutral"
      >
        <HelpItem term="Excluir">
          Confirma a exclusão da conta. A lista é atualizada.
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
          Depois de confirmar, a conta é removida definitivamente.
        </HelpItem>
        <HelpItem term="Conta paga">
          Contas já pagas não podem ser excluídas por aqui. Estorne o pagamento primeiro.
        </HelpItem>
        <HelpNote>
          Na dúvida, não exclua: ajuste a conta ou estorne o pagamento para manter o histórico.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
