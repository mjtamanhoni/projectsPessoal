import { AlertTriangle, Link2, ShieldCheck } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EmpresaModuloExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Excluir vínculo"
        description="Remove um módulo da empresa selecionada."
        icon={<Link2 size={18} />}
        tone="danger"
      >
        <p>
          A linha excluída deixa de existir. A empresa e o módulo continuam cadastrados, mas o módulo não
          aparece mais para essa empresa.
        </p>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Esta ação não tem desfazer e pode retirar telas do menu da empresa. Confirme o módulo e a empresa
          antes de excluir.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Antes de confirmar"
        description="Checagens rápidas."
        icon={<ShieldCheck size={18} />}
        tone="neutral"
      >
        <HelpItem term="Cancelar">
          Fecha sem excluir.
        </HelpItem>
        <HelpItem term="Excluir">
          Remove apenas este vínculo.
        </HelpItem>
        <HelpItem term="Vários módulos">
          Para remover vários de uma vez, edite o conjunto da empresa em vez de excluir linha a linha.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
