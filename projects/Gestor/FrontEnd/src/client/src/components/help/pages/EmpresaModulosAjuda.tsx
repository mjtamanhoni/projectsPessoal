import {
  AlertTriangle,
  BookOpen,
  Boxes,
  Building2,
  Link2,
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

export function EmpresaModulosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Mostra e gerencia, em lista única, quais módulos cada empresa pode usar."
        icon={<Link2 size={18} />}
      >
        <p>
          Cada linha é um módulo liberado para uma empresa. O resultado é o mesmo do painel “Módulos da
          Empresa” na tela <strong>Empresas</strong>, apenas em uma visão por vínculo.
        </p>
        <HelpNote>
          Sem módulos vinculados, os usuários da empresa não veem menu após o login. Configure os módulos
          antes de liberar o acesso.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Barra de título e botões"
        description="Controles do topo da tela."
        icon={<Plus size={18} />}
      >
        <HelpItem term="Novo Vinculo">
          Abre o popup Gerenciar Vínculos para escolher a empresa e marcar os módulos.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega empresas, módulos e vínculos do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Exporta a lista atual para PDF com Código, Módulo e Empresa.
        </HelpItem>
        <HelpItem term="Ver Guia">
          Abre o Guia de Configuração para Superadmin em PDF, com o passo a passo para configurar uma nova
          empresa.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de vínculos"
        description="Cada linha liga um módulo a uma empresa."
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
              <td>Módulo</td>
              <td>Módulo liberado para a empresa.</td>
            </tr>
            <tr>
              <td>Empresa</td>
              <td>Razão social da empresa que recebeu o módulo.</td>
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
        description="Atenção: Editar age sobre o conjunto da empresa."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Abre o popup já com a empresa da linha e <strong>todos</strong> os módulos vinculados a ela. Ao
          salvar, o conjunto da empresa é atualizado, não apenas a linha clicada.
        </HelpItem>
        <HelpItem term="Excluir">
          Remove <strong>apenas</strong> o vínculo daquela linha. Empresa e módulo continuam cadastrados.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Regras e cuidados"
        description="Diferença entre editar e excluir."
        icon={<ListChecks size={18} />}
        tone="danger"
      >
        <HelpItem term="Editar = substituir o conjunto">
          No popup, os módulos marcados passam a ser o conjunto da empresa. Desmarcar remove o vínculo.
        </HelpItem>
        <HelpItem term="Excluir = um vínculo">
          Remove só aquele módulo da empresa. Para tirar vários, exclua linha a linha ou edite o conjunto.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          A exclusão não tem desfazer e pode retirar telas do menu das empresas. Confira antes de confirmar.
        </HelpNote>
        <HelpNote>
          <BookOpen size={14} className="mr-1 inline" />
          Para configurar uma empresa do zero (módulos, usuários e permissões), use o Guia de Configuração.
        </HelpNote>
        <HelpNote>
          <Building2 size={14} className="mr-1 inline" />
          <Boxes size={14} className="mx-1 inline" />
          A mesma operação pode ser feita expandindo a empresa na tela Empresas.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
