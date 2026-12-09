import { AlertTriangle, FileText, ShieldCheck } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function FormularioExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Excluir formulário"
        description="Remove o formulário selecionado do cadastro."
        icon={<FileText size={18} />}
        tone="danger"
      >
        <p>
          Ao excluir, o formulário deixa de existir. Vínculos de usuário e de módulo que apontavam para ele
          podem ser afetados, e a tela pode sumir do menu.
        </p>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Esta ação não tem desfazer. Se o objetivo é apenas restringir o acesso, ajuste os vínculos e as
          permissões em vez de excluir o formulário.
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
          Remove o formulário imediatamente.
        </HelpItem>
        <HelpItem term="Vínculos">
          Verifique em <strong>Módulo x Formulário</strong> e <strong>Usuário x Formulário</strong> se ele está
          em uso.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
