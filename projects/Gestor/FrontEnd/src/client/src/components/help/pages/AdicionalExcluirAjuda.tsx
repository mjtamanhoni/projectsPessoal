import { AlertTriangle, Info, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function AdicionalExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Pede a confirmação para excluir um adicional."
        icon={<Trash2 size={18} />}
      >
        <p>
          Abre pela ação <strong>Excluir</strong> no menu da linha. O adicional só é removido após a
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
          Depois de confirmar, o adicional é removido definitivamente.
        </HelpItem>
        <HelpItem term="Vínculos">
          As classificações vinculadas a este adicional também deixam de aparecer na lista.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Para manter o cadastro no histórico, prefira editar e desmarcar o campo Ativo.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
