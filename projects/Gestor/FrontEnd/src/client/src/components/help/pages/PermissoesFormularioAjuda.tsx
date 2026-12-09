import {
  AlertTriangle,
  ListChecks,
  Lock,
  ShieldCheck,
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

export function PermissoesFormularioAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Define quais ações cada usuário pode executar em cada formulário já vinculado a ele."
        icon={<ShieldCheck size={18} />}
      >
        <p>
          A tela lista os <strong>vínculos de usuário × formulário</strong>. Para cada vínculo, o botão{' '}
          <strong>Gerenciar</strong> abre o popup onde você marca as ações permitidas (visualizar, incluir,
          editar, excluir, baixar, estornar e exportar).
        </p>
        <HelpNote>
          Se o vínculo ainda não existe, crie primeiro em <strong>Usuário x Formulário</strong>. Esta tela só
          define permissões para vínculos que já existem.
        </HelpNote>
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
              <td>Pessoa que receberá as permissões.</td>
            </tr>
            <tr>
              <td>Formulário</td>
              <td>Tela à qual as permissões se aplicam.</td>
            </tr>
            <tr>
              <td>Permissões</td>
              <td>Lista das ações já liberadas para aquele vínculo.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>Botão <strong>Gerenciar</strong>, que abre o popup de permissões.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Ações que podem ser liberadas"
        description="As mesmas opções aparecem no popup Gerenciar."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Visualizar">
          Permite abrir e consultar a tela.
        </HelpItem>
        <HelpItem term="Incluir">
          Permite criar novos registros.
        </HelpItem>
        <HelpItem term="Editar">
          Permite alterar registros existentes.
        </HelpItem>
        <HelpItem term="Excluir">
          Permite remover registros.
        </HelpItem>
        <HelpItem term="Baixar">
          Permite baixar títulos (quando a tela tiver essa ação).
        </HelpItem>
        <HelpItem term="Estornar">
          Permite desfazer uma baixa.
        </HelpItem>
        <HelpItem term="Exportar">
          Permite exportar dados e relatórios da tela.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Regras e cuidados"
        description="Como o sistema usa essas permissões."
        icon={<Lock size={18} />}
        tone="danger"
      >
        <HelpItem term="O que não estiver marcado fica bloqueado">
          As ações desmarcadas não são liberadas para o usuário naquele formulário, e os botões correspondentes
          tendem a não aparecer.
        </HelpItem>
        <HelpItem term="Sem vínculo, sem restrição">
          Um usuário sem nenhum formulário vinculado fica irrestrito e acessa os formulários dos módulos da
          empresa. Ao criar vínculos, as permissões passam a valer.
        </HelpItem>
        <HelpItem term="Por vínculo">
          As permissões valem para aquele usuário naquele formulário. Outro formulário do mesmo usuário tem
          configuração própria.
        </HelpItem>
        <HelpNote>
          <Users size={14} className="mr-1 inline" />
          Se a lista estiver vazia, crie os vínculos em <strong>Usuário x Formulário</strong> e volte para cá.
        </HelpNote>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Esta tela não tem busca, filtro, atualizar nem imprimir. As permissões são salvas pelo botão dentro do
          popup Gerenciar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
