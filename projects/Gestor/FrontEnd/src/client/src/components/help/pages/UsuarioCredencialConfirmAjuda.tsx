import {
  AlertTriangle,
  KeyRound,
  ShieldCheck,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function UsuarioCredencialConfirmAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="É a confirmação final quando o superadmin redefine a senha ou o PIN de outro usuário."
        icon={<ShieldCheck size={18} />}
      >
        <p>
          Depois de preencher a nova senha ou o novo PIN, o superadmin recebe esta confirmação extra. Ela
          existe porque a redefinição é feita <strong>sem a credencial anterior</strong> e passa a valer
          imediatamente.
        </p>
      </HelpSection>

      <HelpSection
        title="O que acontece ao confirmar"
        description="Entenda o efeito da redefinição."
        icon={<KeyRound size={18} />}
        tone="neutral"
      >
        <HelpItem term="Senha">
          A senha do usuário é substituída pela nova informada. A senha anterior deixa de funcionar na hora.
        </HelpItem>
        <HelpItem term="PIN">
          O PIN do usuário é substituído pelo novo de 4 dígitos. O PIN anterior deixa de funcionar.
        </HelpItem>
        <HelpItem term="Imediato">
          O usuário já pode acessar com a nova credencial, sem precisar confirmar e-mail ou aguardar
          aprovação.
        </HelpItem>
        <HelpItem term="Cancelar / X">
          Cancela a redefinição. A credencial atual do usuário continua valendo.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Como a troca é imediata e sem a senha antiga, avise o usuário por um canal seguro e certifique-se de
          que a pessoa certa está selecionada antes de confirmar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
