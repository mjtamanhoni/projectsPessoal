import {
  AlertTriangle,
  Building2,
  KeyRound,
  ListChecks,
  Save,
  UserPlus,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function UsuarioFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra um novo usuário ou altera os dados de um usuário existente. Campos com asterisco (*) são obrigatórios."
        icon={<UserPlus size={18} />}
      >
        <p>
          O popup abre pelo botão <strong>Novo Usuario</strong> ou pela ação <strong>Editar</strong> na
          tabela. No modo de edição, os dados já vêm preenchidos — mas as credenciais (senha e PIN) não são
          exibidas.
        </p>
        <HelpNote>
          Para trocar a senha ou o PIN de um usuário já cadastrado, use as ações <strong>Alterar Senha</strong>{' '}
          e <strong>Alterar PIN</strong> no menu da linha.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Dados do usuário"
        description="Identificação e preferências."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Empresa * (superadmin)">
          Só aparece para superadmin. Define a qual empresa o usuário pertence. Para os demais perfis, a
          empresa é a do próprio usuário logado.
        </HelpItem>
        <HelpItem term="Nome *">
          Nome do usuário. É o nome exibido na lista, no topo da tela e nos registros que ele cria.
        </HelpItem>
        <HelpItem term="Email">
          E-mail do usuário, usado para login e contato. Quando informado, precisa ter formato válido.
        </HelpItem>
        <HelpItem term="Visualizar todas as mensagens (Sino)">
          Quando marcado, o usuário vê no sino tanto os avisos do sistema quanto as mensagens direcionadas a
          outras pessoas. Desmarcado, vê apenas o que for endereçado a ele.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Credenciais (somente cadastro novo)"
        description="Estes campos aparecem apenas na criação. Na edição eles ficam ocultos."
        icon={<KeyRound size={18} />}
      >
        <HelpItem term="Senha * / Confirmar Senha *">
          Senha de acesso ao sistema. Os dois campos precisam ser iguais; o sistema valida antes de salvar.
        </HelpItem>
        <HelpItem term="PIN * / Confirmar PIN *">
          PIN de 4 dígitos, usado em fluxos que pedem PIN (por exemplo, aplicativos móveis). Os dois campos
          precisam coincidir.
        </HelpItem>
        <HelpNote>
          Escolha uma senha forte e um PIN fácil de lembrar, mas difícil de adivinhar. Nunca compartilhe essas
          credenciais.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou cancelar o cadastro."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava o usuário. O popup fecha e a mensagem de sucesso aparece.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem salvar. Alterações feitas na edição são descartadas.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Fecha como Cancelar. O botão de ajuda (?) no cabeçalho abre esta explicação a qualquer momento.
        </HelpItem>
        <HelpItem term="Validações">
          Se faltar um campo obrigatório, as senhas/PINs não coincidirem ou o e-mail estiver inválido, o
          sistema mostra a mensagem em vermelho e não salva até corrigir.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          O superadmin precisa selecionar a empresa ao criar um usuário; sem isso, o cadastro não é salvo.
        </HelpNote>
        <Building2 size={14} className="mr-1 inline" />
        <span className="text-sm">
          Dica: após criar o usuário, expanda a linha e vincule os formulários que ele deve acessar.
        </span>
      </HelpSection>
    </HelpContent>
  );
}
