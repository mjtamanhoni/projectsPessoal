import {
  AlertTriangle,
  KeyRound,
  ListChecks,
  ShieldCheck,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function UsuarioSenhaAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Altera a senha de acesso ao sistema. Para o próprio usuário, exige a senha atual; para o superadmin, permite redefinir a senha de outra pessoa."
        icon={<KeyRound size={18} />}
      >
        <p>
          O popup abre pela ação <strong>Alterar Senha</strong> do menu da linha. O título muda conforme o
          perfil: <strong>Alterar Senha</strong> para o fluxo comum e <strong>Redefinir Senha</strong> para o
          superadmin.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos do formulário"
        description="O que cada campo pede."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Senha Atual * (fluxo comum)">
          A senha atual do usuário. Serve como confirmação de identidade antes da troca.
        </HelpItem>
        <HelpItem term="Nova Senha *">
          A senha que passará a valer. Escolha uma senha forte.
        </HelpItem>
        <HelpItem term="Confirmar Senha *">
          Repita a nova senha. Os dois campos precisam ser iguais.
        </HelpItem>
        <HelpNote>
          No modo superadmin, o campo de senha atual não aparece: a redefinição é feita diretamente, sem
          conhecer a senha anterior.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botões e efeitos"
        description="Como concluir a alteração."
        icon={<ShieldCheck size={18} />}
        tone="neutral"
      >
        <HelpItem term="Alterar Senha">
          Valida os campos e grava a nova senha. A mensagem de sucesso aparece e o popup fecha.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem alterar a senha.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Fecha como Cancelar. O botão de ajuda (?) no cabeçalho abre esta explicação.
        </HelpItem>
        <HelpItem term="Confirmação extra (superadmin)">
          Ao redefinir a senha de outra pessoa, o sistema ainda pede uma confirmação adicional antes de
          concluir.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Depois de alterar, avise a pessoa por um canal seguro. A senha antiga deixa de funcionar
          imediatamente.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
