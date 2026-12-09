import { AlertTriangle, RotateCcw } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ContaReceberEstornarAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Pede a confirmação para estornar o recebimento de uma conta."
        icon={<RotateCcw size={18} />}
      >
        <p>
          Abre pela ação <strong>Estornar Recebimento</strong> no menu de uma conta já recebida. O estorno
          desfaz a baixa e devolve a conta para pendente.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como confirmar ou desistir."
        icon={<RotateCcw size={18} />}
        tone="neutral"
      >
        <HelpItem term="Estornar">
          Confirma o estorno. A data e o valor recebidos deixam de valer e a conta volta a ficar em aberto.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem estornar. O mesmo vale para o X ou clicar fora.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Atenção"
        description="O que muda ao estornar."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="A conta permanece">
          O estorno não exclui a conta: apenas desfaz o recebimento.
        </HelpItem>
        <HelpItem term="Permissão">
          A ação exige permissão de Estornar em contas a receber.
        </HelpItem>
        <HelpNote>
          Use o estorno para corrigir uma baixa feita por engano e depois faça a baixa novamente com os dados
          corretos.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
