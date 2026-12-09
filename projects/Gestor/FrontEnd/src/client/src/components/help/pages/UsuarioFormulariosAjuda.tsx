import {
  AlertTriangle,
  Link2,
  ListChecks,
  MoreHorizontal,
  Plus,
  Table2,
  Users,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function UsuarioFormulariosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Vincula usuários a formulários para controlar quais telas cada pessoa pode acessar."
        icon={<Link2 size={18} />}
      >
        <p>
          Aqui você cria o par <strong>usuário + formulário</strong>. O vínculo libera o formulário para o
          usuário; as ações dentro dele (incluir, editar, excluir etc.) são definidas em{' '}
          <strong>Permissões</strong>.
        </p>
        <HelpNote>
          Um usuário <strong>sem nenhum vínculo</strong> fica irrestrito e acessa todos os formulários dos
          módulos da empresa. Crie vínculos apenas quando quiser restringir.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Barra de título e botões"
        description="Controles do topo da tela."
        icon={<Plus size={18} />}
      >
        <HelpItem term="Novo Vínculo">
          Abre o popup para escolher usuário e formulário.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista de vínculos do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Exporta a lista atual para PDF com Código, Usuário e Formulário.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de vínculos"
        description="Cada linha é um par usuário + formulário."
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
              <td>Código</td>
              <td>Identificador do vínculo.</td>
            </tr>
            <tr>
              <td>Usuário</td>
              <td>Pessoa que recebe acesso ao formulário.</td>
            </tr>
            <tr>
              <td>Formulário</td>
              <td>Tela liberada para essa pessoa.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>Menu (⋮) com Editar e Excluir.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Menu de ações da linha"
        description="Abre pelo botão de três pontos (⋮)."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Abre o popup com usuário e formulário do vínculo para alteração.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão do vínculo.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Regras e cuidados"
        description="O que o vínculo afeta."
        icon={<ListChecks size={18} />}
        tone="danger"
      >
        <HelpItem term="Vínculo não é permissão">
          O vínculo só define que o formulário aparece/acessa. Para liberar incluir, editar ou excluir, use a
          tela <strong>Permissões</strong>.
        </HelpItem>
        <HelpItem term="Um par por vez">
          Cadastre um usuário e um formulário por vínculo. Para liberar várias telas, crie um vínculo para cada.
        </HelpItem>
        <HelpItem term="Exclusão">
          Remover o vínculo pode deixar o usuário irrestrito novamente, se não restar nenhum outro vínculo.
        </HelpItem>
        <HelpNote>
          <Users size={14} className="mr-1 inline" />
          Antes de excluir, confira se o usuário não depende desse vínculo para acessar a tela.
        </HelpNote>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Esta tela não tem busca nem filtro. Use a ordenação das colunas para localizar o vínculo.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
