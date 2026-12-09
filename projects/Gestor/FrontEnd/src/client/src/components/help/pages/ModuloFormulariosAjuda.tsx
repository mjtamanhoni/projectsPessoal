import {
  AlertTriangle,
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

export function ModuloFormulariosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Mostra e gerencia, em lista única, os vínculos entre módulos e formulários."
        icon={<Link2 size={18} />}
      >
        <p>
          Cada linha é um formulário pertencente a um módulo. O mesmo resultado pode ser obtido pelo painel
          expandido da tela <strong>Módulos</strong>.
        </p>
        <HelpNote>
          O vínculo define quais telas aparecem quando o módulo é liberado para uma empresa. Sem formulários, o
          módulo fica vazio.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Barra de título e botões"
        description="Controles do topo da tela."
        icon={<Plus size={18} />}
      >
        <HelpItem term="Novo Vínculo">
          Abre o popup Gerenciar Vínculos para escolher um módulo e marcar seus formulários.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega módulos, formulários e vínculos.
        </HelpItem>
        <HelpItem term="Imprimir">
          Exporta a lista atual para PDF com Código, Módulo e Formulário.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de vínculos"
        description="Cada linha é um formulário dentro de um módulo."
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
              <td>Módulo ao qual o formulário pertence.</td>
            </tr>
            <tr>
              <td>Formulário</td>
              <td>Tela vinculada ao módulo.</td>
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
        description="Atenção: Editar age sobre o conjunto do módulo."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Abre o popup já com o módulo da linha e todos os formulários vinculados a ele. Ao salvar, o conjunto
          do módulo é atualizado, não apenas a linha clicada.
        </HelpItem>
        <HelpItem term="Excluir">
          Remove <strong>apenas</strong> o vínculo daquela linha. Módulo e formulário continuam cadastrados.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Regras e cuidados"
        description="Diferença entre editar e excluir."
        icon={<ListChecks size={18} />}
        tone="danger"
      >
        <HelpItem term="Editar = substituir o conjunto">
          No popup, os formulários marcados passam a ser o conjunto do módulo. Desmarcar remove o vínculo.
        </HelpItem>
        <HelpItem term="Excluir = um vínculo">
          Excluir remove só aquele formulário do módulo. Para tirar vários, exclua linha a linha ou edite o
          conjunto.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          A exclusão não tem desfazer. Confira o módulo e o formulário antes de confirmar.
        </HelpNote>
        <HelpNote>
          Para gerenciar o módulo inteiro de uma vez, prefira a tela <strong>Módulos</strong> e o painel
          expandido.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
