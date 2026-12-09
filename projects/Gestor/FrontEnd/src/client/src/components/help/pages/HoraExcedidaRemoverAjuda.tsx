import { AlertTriangle, Info, RotateCcw } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function HoraExcedidaRemoverAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Pede a confirmação para remover o ajuste manual de uma competência."
        icon={<RotateCcw size={18} />}
      >
        <p>
          Abre pela ação <strong>Remover ajuste</strong> no menu da linha, disponível apenas quando
          existe ajuste manual. Ao confirmar, o ajuste é zerado.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como confirmar ou desistir."
        icon={<RotateCcw size={18} />}
        tone="neutral"
      >
        <HelpItem term="Remover">
          Zera o ajuste manual da competência. O saldo acumulado volta a ser calculado apenas
          automaticamente.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem remover. O mesmo vale para o X ou clicar fora.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Atenção"
        description="A remoção não pode ser desfeita."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="Sem desfazer">
          Depois de confirmar, o ajuste manual é perdido. Para recriar, será preciso lançar um novo
          ajuste.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O saldo automático de horas trabalhadas e abatidas não é afetado; somente o ajuste manual é
          zerado.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
