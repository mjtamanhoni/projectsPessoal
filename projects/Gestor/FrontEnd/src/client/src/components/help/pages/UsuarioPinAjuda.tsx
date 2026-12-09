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

export function UsuarioPinAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Define um novo PIN de 4 dígitos para o usuário. O PIN é usado em fluxos que pedem essa confirmação, como os aplicativos móveis."
        icon={<KeyRound size={18} />}
      >
        <p>
          O popup abre pela ação <strong>Alterar PIN</strong> do menu da linha. Ele altera apenas o PIN, sem
          mexer na senha de acesso.
        </p>
        <HelpNote>
          O PIN não substitui a senha comum: são credenciais diferentes. A senha continua sendo usada para
          entrar no sistema web.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Campos do formulário"
        description="O que cada campo pede."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Novo PIN *">
          O novo PIN, com exatamente 4 dígitos numéricos. O campo aceita até quatro caracteres.
        </HelpItem>
        <HelpItem term="Confirmar PIN *">
          Repita o novo PIN. Os dois campos precisam ser iguais.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e efeitos"
        description="Como concluir a alteração."
        icon={<ShieldCheck size={18} />}
        tone="neutral"
      >
        <HelpItem term="Alterar PIN">
          Valida e grava o novo PIN. A mensagem de sucesso aparece e o popup fecha.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem alterar o PIN.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Fecha como Cancelar. O botão de ajuda (?) no cabeçalho abre esta explicação.
        </HelpItem>
        <HelpItem term="Confirmação extra (superadmin)">
          Ao alterar o PIN de outra pessoa, o sistema pode pedir uma confirmação adicional antes de concluir.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Evite PINs óbvios, como 0000 ou sequências. Depois de alterar, avise o usuário por um canal seguro.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
