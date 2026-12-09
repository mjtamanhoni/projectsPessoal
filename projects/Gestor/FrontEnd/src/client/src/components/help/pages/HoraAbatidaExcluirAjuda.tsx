import { AlertTriangle, Info, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function HoraAbatidaExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Pede a confirmação para excluir um abatimento."
        icon={<Trash2 size={18} />}
      >
        <p>
          Abre pela ação <strong>Excluir</strong> no menu da linha. O abatimento só é removido após a
          confirmação.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como confirmar ou desistir."
        icon={<Trash2 size={18} />}
        tone="neutral"
      >
        <HelpItem term="Excluir">
          Confirma a exclusão. A lista e os totais são atualizados.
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
          Depois de confirmar, o abatimento é removido definitivamente.
        </HelpItem>
        <HelpItem term="Recálculo">
          A exclusão altera os totais de horas e valores exibidos nas telas de Horas e no Dashboard Horas.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Para apenas corrigir o valor ou a taxa, use <strong>Editar</strong> em vez de excluir.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
