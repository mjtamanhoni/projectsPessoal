import {
  AlertTriangle,
  Filter,
  KeyRound,
  ListChecks,
  MoreHorizontal,
  ShieldCheck,
  Table2,
  UserCog,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function UsuariosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É o cadastro de usuários do sistema. Aqui você cria e mantém as pessoas que acessam o Gestor, define credenciais e quais formulários cada uma pode abrir."
        icon={<UserCog size={18} />}
      >
        <p>
          Cada usuário pertence a uma empresa, acessa com e-mail/senha (e PIN em alguns fluxos) e tem os
          formulários vinculados a ele. O <strong>Código</strong> é gerado automaticamente.
        </p>
        <HelpNote>
          Esta tela é sobre acesso ao sistema, não sobre o ponto eletrônico. O vínculo do colaborador com
          serviços e marcações é feito nas telas de horas/ponto.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo do uso"
        description="A ordem mais comum: localizar, cadastrar, conceder acesso e manter credenciais."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Localize um usuário">
          Use a busca por nome ou e-mail. O filtro de status alterna entre ativos, inativos e todos.
        </HelpItem>
        <HelpItem term="2. Cadastre um novo">
          Clique em <strong>Novo Usuario</strong> (só aparece com permissão de Incluir) e informe nome,
          e-mail, credenciais e a opção de mensagens.
        </HelpItem>
        <HelpItem term="3. Vincule formulários">
          Expanda a linha do usuário e use <strong>Vincular</strong> para liberar os formulários que ele deve
          acessar.
        </HelpItem>
        <HelpItem term="4. Mantenha as credenciais">
          Pelo menu de ações da linha, use <strong>Alterar Senha</strong> e <strong>Alterar PIN</strong> quando
          necessário.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Barra de título e filtros"
        description="O que cada controle do topo da tela faz."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Filtro de Empresa (superadmin)">
          Só aparece para superadmin. Permite ver os usuários da empresa atual, de todas as empresas ou de uma
          empresa específica.
        </HelpItem>
        <HelpItem term="Busca">
          Procura por nome e e-mail. Ignora acentos e maiúsculas/minúsculas.
        </HelpItem>
        <HelpItem term="Filtro de Status">
          Alterna entre ativos, inativos e todos. O padrão é Ativos.
        </HelpItem>
        <HelpItem term="Limpar filtros (x)">
          Volta a busca para vazio e o status para Ativos.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Exporta a lista filtrada para PDF, incluindo os formulários vinculados quando houver.
        </HelpItem>
        <HelpItem term="Novo Usuario">
          Abre o popup de cadastro. O botão só aparece com permissão de <strong>Incluir</strong>.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de usuários"
        description="Cada linha é um usuário. Clique nos títulos para ordenar."
        icon={<Table2 size={18} />}
      >
        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Coluna</th>
              <th scope="col">O que significa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Expandir</td>
              <td>Abre o painel “Formulários Vinculados” abaixo da linha.</td>
            </tr>
            <tr>
              <td>Código</td>
              <td>Número do usuário dentro da empresa.</td>
            </tr>
            <tr>
              <td>Nome</td>
              <td>Nome do usuário.</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>E-mail usado para login e contato.</td>
            </tr>
            <tr>
              <td>Sino</td>
              <td>
                <strong>Todas</strong>: o usuário vê todas as mensagens; <strong>Direcionadas</strong>: vê
                apenas as mensagens endereçadas a ele.
              </td>
            </tr>
            <tr>
              <td>Empresa</td>
              <td>Código da empresa à qual o usuário pertence.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>Menu (⋮) com as operações permitidas para o seu usuário.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Painel Formulários Vinculados"
        description="Abre ao expandir a linha. Define quais formulários o usuário enxerga."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Vincular">
          Abre o popup para escolher um formulário e vinculá-lo ao usuário. Exige permissão em vínculos de
          formulário.
        </HelpItem>
        <HelpItem term="Lista de vínculos">
          Mostra código e nome do formulário, com um botão de excluir para remover o vínculo.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega apenas os vínculos daquele usuário.
        </HelpItem>
        <HelpNote>
          O vínculo libera o formulário para o usuário. As permissões de incluir, editar e excluir dentro de
          cada formulário são configuradas à parte, na tela de permissões.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Menu de ações da linha"
        description="Abre pelo botão de três pontos (⋮) na coluna Ações."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Abre o popup com os dados do usuário. Na edição, as senhas e o PIN não aparecem — use as ações
          próprias para trocá-los.
        </HelpItem>
        <HelpItem term="Alterar Senha">
          Abre o popup de senha. Para o próprio usuário, pede a senha atual; para o superadmin, permite
          redefinir.
        </HelpItem>
        <HelpItem term="Alterar PIN">
          Abre o popup de PIN (4 dígitos) para definir um novo PIN.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão do usuário.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Regras e permissões"
        description="Detalhes que evitam problemas de acesso."
        icon={<ShieldCheck size={18} />}
        tone="danger"
      >
        <HelpItem term="Superadmin">
          O superadmin escolhe a empresa ao cadastrar e pode redefinir senha/PIN de outros usuários sem
          informar a credencial anterior.
        </HelpItem>
        <HelpItem term="Sino de mensagens">
          A opção “Visualizar todas as mensagens (Sino)” muda o que o usuário vê no sino. Sem ela, ele vê
          apenas as mensagens direcionadas a ele.
        </HelpItem>
        <HelpItem term="Credenciais">
          A senha e o PIN são gravados de forma protegida. Ninguém consegue visualizá-los depois; para trocar,
          é preciso redefinir.
        </HelpItem>
        <HelpItem term="Permissões">
          Incluir, editar, excluir, alterar senha/PIN e vincular formulários dependem das permissões do seu
          usuário. Sem elas, as ações não aparecem.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Excluir um usuário remove o acesso dele ao sistema. Confirme antes: a exclusão não tem desfazer.
        </HelpNote>
        <KeyRound size={14} className="mr-1 inline" />
        <span className="text-sm">
          Dica: ao criar um usuário, já vincule os formulários que ele vai usar e defina as permissões na tela
          de permissões.
        </span>
      </HelpSection>
    </HelpContent>
  );
}
