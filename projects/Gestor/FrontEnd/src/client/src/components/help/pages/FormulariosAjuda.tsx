import {
  AlertTriangle,
  FileText,
  ListChecks,
  MoreHorizontal,
  Plus,
  Table2,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function FormulariosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É o cadastro das telas que podem ser vinculadas a usuários, módulos e permissões."
        icon={<FileText size={18} />}
      >
        <p>
          Cada formulário é uma tela do sistema. Ele é usado em <strong>Usuário x Formulário</strong>,{' '}
          <strong>Módulo x Formulário</strong>, <strong>Módulos</strong> e <strong>Permissões</strong>.
        </p>
        <HelpNote>
          Use no nome exatamente o nome da tela no sistema. É por esse nome que o menu e as permissões se ligam
          à página.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Barra de título e botões"
        description="Controles do topo da tela."
        icon={<Plus size={18} />}
      >
        <HelpItem term="Novo Formulário">
          Abre o popup de cadastro. O botão só aparece com permissão de <strong>Incluir</strong>.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Exporta a lista atual para PDF com Código e Nome.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de formulários"
        description="Cada linha é um formulário. Clique nos títulos para ordenar."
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
              <td>Identificador do formulário.</td>
            </tr>
            <tr>
              <td>Nome</td>
              <td>Nome da tela, usado nos vínculos e permissões.</td>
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
          Abre o popup com o Nome do formulário.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão do formulário.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Regras e cuidados"
        description="Impacto nos vínculos e no menu."
        icon={<ListChecks size={18} />}
        tone="danger"
      >
        <HelpItem term="Nome correto">
          Formulários com nome diferente do usado no sistema podem não aparecer no menu ou nas permissões.
        </HelpItem>
        <HelpItem term="Exclusão">
          Excluir um formulário que está vinculado a usuários ou módulos pode retirar o acesso à tela. Verifique
          os vínculos antes.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          A exclusão não tem desfazer. Se a tela só deve sair de um módulo, edite o vínculo do módulo em vez de
          excluir o formulário.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
