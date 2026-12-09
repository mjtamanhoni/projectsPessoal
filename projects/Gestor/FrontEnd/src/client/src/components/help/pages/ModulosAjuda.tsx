import {
  AlertTriangle,
  Boxes,
  ChevronDown,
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

export function ModulosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Módulos agrupam formulários. Depois de criados, são atribuídos às empresas."
        icon={<Boxes size={18} />}
      >
        <p>
          Um módulo representa um conjunto de telas (por exemplo, Geral, Gestor, Produção ou Horas Trabalhadas).
          Cada empresa só vê os módulos vinculados a ela em <strong>Empresas</strong>.
        </p>
        <HelpNote>
          Sem módulos vinculados à empresa, o usuário não vê nenhum menu após o login. Cadastre o módulo aqui e
          vincule à empresa depois.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Barra de título e botões"
        description="Controles do topo da tela."
        icon={<Plus size={18} />}
      >
        <HelpItem term="Novo Módulo">
          Abre o popup de cadastro. O botão só aparece com permissão de <strong>Incluir</strong>.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista de módulos.
        </HelpItem>
        <HelpItem term="Imprimir">
          Exporta a lista para PDF. Quando há formulários carregados no painel expandido, eles também entram no
          PDF.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de módulos"
        description="Cada linha é um módulo. Clique nos títulos para ordenar."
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
              <td>Abre o painel “Formulários do Módulo” abaixo da linha.</td>
            </tr>
            <tr>
              <td>Código</td>
              <td>Identificador do módulo.</td>
            </tr>
            <tr>
              <td>Nome</td>
              <td>Nome do módulo exibido no menu.</td>
            </tr>
            <tr>
              <td>Descrição</td>
              <td>Texto livre para identificar o módulo.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>Menu (⋮) com Editar e Excluir.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Painel Formulários do Módulo"
        description="Abre ao expandir a linha. Mostra e altera os formulários do módulo."
        icon={<ChevronDown size={18} />}
      >
        <HelpItem term="Adicionar">
          Abre o popup <strong>Vincular Formulários</strong> com a lista de formulários para marcar. Exige
          permissão de Incluir.
        </HelpItem>
        <HelpItem term="Lista de formulários">
          Mostra código e nome. O selo <strong>Abertura</strong> aparece quando o formulário está marcado como
          abertura do módulo.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega apenas os formulários daquele módulo.
        </HelpItem>
        <HelpNote>
          O vínculo salvo no painel substitui o conjunto de formulários do módulo. Para o mesmo resultado em
          tela separada, use <strong>Módulo x Formulário</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Menu de ações da linha"
        description="Abre pelo botão de três pontos (⋮)."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Abre o popup com Nome e Descrição do módulo.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão do módulo.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Regras e cuidados"
        description="O que depende do módulo."
        icon={<ListChecks size={18} />}
        tone="danger"
      >
        <HelpItem term="Ordem de configuração">
          Crie o módulo, vincule os formulários e depois atribua o módulo à empresa em <strong>Empresas</strong>.
        </HelpItem>
        <HelpItem term="Impacto da exclusão">
          Excluir um módulo pode remover o acesso das empresas que o utilizam. Confira os vínculos antes.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          A exclusão não tem desfazer. Para apenas tirar o módulo de uma empresa, desvincule em Empresas.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
