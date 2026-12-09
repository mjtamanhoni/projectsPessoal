import { AlertTriangle, Info, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function PagamentoTituloExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Pede a confirmação para excluir um pagamento de título."
        icon={<Trash2 size={18} />}
      >
        <p>
          Abre pelo ícone de lixeira na lista de pagamentos da linha expandida. Remove apenas aquele
          pagamento, sem apagar o título.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Esta é a forma correta de corrigir um pagamento lançado por engano.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como confirmar ou desistir."
        icon={<Trash2 size={18} />}
        tone="neutral"
      >
        <HelpItem term="Excluir">
          Confirma a exclusão do pagamento. O status e o saldo do título são recalculados.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem excluir. O mesmo vale para o X ou clicar fora.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Atenção"
        description="O que muda ao excluir."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="Recálculo">
          O título pode voltar de Baixado para Parcial ou Pendente, conforme o saldo restante.
        </HelpItem>
        <HelpItem term="Sem desfazer">
          Depois de confirmar, o pagamento é removido definitivamente.
        </HelpItem>
        <HelpNote>
          A ação exige permissão de Excluir em títulos a pagar. Se não aparecer a lixeira, seu usuário não tem
          essa permissão.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
