import { AlertTriangle, Link2, ShieldCheck } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ModuloFormularioExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Excluir vínculo"
        description="Remove um formulário do módulo selecionado."
        icon={<Link2 size={18} />}
        tone="danger"
      >
        <p>
          A linha excluída deixa de existir. O módulo e o formulário continuam cadastrados, mas o formulário
          não aparece mais dentro desse módulo.
        </p>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Esta ação não tem desfazer e pode retirar a tela do menu das empresas que usam o módulo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Antes de confirmar"
        description="Confira o que será removido."
        icon={<ShieldCheck size={18} />}
        tone="neutral"
      >
        <HelpItem term="Cancelar">
          Fecha sem excluir.
        </HelpItem>
        <HelpItem term="Excluir">
          Remove apenas este vínculo.
        </HelpItem>
        <HelpItem term="Vários vínculos">
          Para remover vários de uma vez, edite o conjunto do módulo em vez de excluir linha a linha.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
