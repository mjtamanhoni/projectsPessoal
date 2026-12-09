import { AlertTriangle, Link2, ShieldCheck } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function UsuarioFormularioExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Excluir vínculo"
        description="Remove o acesso do usuário ao formulário selecionado."
        icon={<Link2 size={18} />}
        tone="danger"
      >
        <p>
          O vínculo deixa de existir e as permissões configuradas para essa dupla usuário + formulário são
          descartadas. O usuário e o formulário continuam cadastrados.
        </p>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Esta ação não tem desfazer. Se o usuário ficar sem nenhum vínculo, ele volta a ser irrestrito e acessa
          todos os formulários dos módulos da empresa.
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
          Remove o vínculo imediatamente.
        </HelpItem>
        <HelpItem term="Alternativa">
          Se a intenção é só bloquear ações, ajuste em <strong>Permissões</strong> em vez de excluir o vínculo.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
