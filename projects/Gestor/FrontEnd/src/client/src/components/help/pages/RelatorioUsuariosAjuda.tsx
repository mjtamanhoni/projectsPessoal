import {
  Download,
  Info,
  ListChecks,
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

export function RelatorioUsuariosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista, em modo somente leitura, os usuários cadastrados."
        icon={<Users size={18} />}
      >
        <p>
          A tela mostra a quantidade de usuários e a relação por nome e e-mail, com opção de gerar um PDF da
          listagem.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Não há busca, filtro nem edição aqui. Para incluir ou alterar usuários, use a tela{' '}
          <strong>Usuários</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Lista e contagem"
        description="O que aparece acima e na tabela."
        icon={<Table2 size={18} />}
      >
        <HelpItem term="Contagem">
          O texto “N usuario(s) encontrado(s)” mostra o total da listagem.
        </HelpItem>
        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Coluna</th>
              <th scope="col">O que significa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Nome</td>
              <td>Nome do usuário cadastrado.</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>E-mail do usuário. Sem e-mail, aparece “-”.</td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpNote>
          Lista vazia exibe “Nenhum usuário encontrado” e desabilita a exportação.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Exportar PDF"
        description="Gera a relação para visualizar ou baixar."
        icon={<Download size={18} />}
      >
        <HelpItem term="Exportar PDF">
          Monta o PDF com o título “Relação de Usuários”, a data de emissão e a lista de nomes e e-mails. O
          botão fica desabilitado quando não há usuários.
        </HelpItem>
        <HelpItem term="Confirmação">
          Depois de gerar, aparece o popup <strong>Visualizar Relatório</strong> para escolher entre visualizar
          e baixar.
        </HelpItem>
        <HelpNote>
          <ListChecks size={14} className="mr-1 inline" />
          O PDF sai exatamente com a lista atual da tela. Confira a contagem antes de exportar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
