import { AlertTriangle, Info, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ServicoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Pede a confirmação para excluir um serviço."
        icon={<Trash2 size={18} />}
      >
        <p>
          Abre pela ação <strong>Excluir</strong> no menu da linha. O serviço só é removido após a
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
          Confirma a exclusão. A lista é atualizada.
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
          Depois de confirmar, o serviço é removido definitivamente.
        </HelpItem>
        <HelpItem term="Serviço em uso">
          Se já existir hora trabalhada ou abatimento vinculado, a exclusão pode ser recusada. Nesse
          caso, prefira manter o cadastro em vez de excluir.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Excluir remove o cadastro; lançamentos antigos que apontam para ele deixam de ter referência
          válida.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
