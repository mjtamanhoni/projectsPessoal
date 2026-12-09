import {
  AlertTriangle,
  Filter,
  ListChecks,
  MoreHorizontal,
  RefreshCw,
  ShieldCheck,
  Table2,
  Truck,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function FornecedoresAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É o cadastro de fornecedores da empresa. Compras, contas a pagar e custos usam os fornecedores registrados aqui."
        icon={<Truck size={18} />}
      >
        <p>
          Cada fornecedor guarda nome, contatos e endereço. O <strong>Código</strong> é gerado
          automaticamente pela empresa e aparece nas telas de compra, contas e relatórios.
        </p>
        <HelpNote>
          Cadastre o fornecedor antes de lançar compras de insumo ou contas a pagar, para que ele possa ser
          selecionado na hora do lançamento.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo do uso"
        description="A ordem mais comum: localizar, cadastrar ou editar e conferir."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Localize um fornecedor">
          Use a busca por nome, telefone, celular ou e-mail. O filtro de status decide se você vê ativos,
          inativos ou todos.
        </HelpItem>
        <HelpItem term="2. Cadastre um novo">
          Clique em <strong>Novo Fornecedor</strong> (só aparece com permissão de Incluir) e preencha o
          formulário.
        </HelpItem>
        <HelpItem term="3. Edite quando precisar">
          No menu de ações da linha, use <strong>Editar</strong> para corrigir os dados.
        </HelpItem>
        <HelpItem term="4. Imprima, se precisar">
          O botão de impressora no topo gera um PDF da lista já filtrada.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Barra de título e filtros"
        description="O que cada controle do topo da tela faz."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Busca">
          Procura em nome, telefone, celular e e-mail. Ignora acentos e maiúsculas/minúsculas.
        </HelpItem>
        <HelpItem term="Filtro de Status">
          <strong>Ativos</strong> mostra só fornecedores em uso; <strong>Inativos</strong> mostra os
          desativados; <strong>Todos</strong> mostra os dois. O padrão é Ativos.
        </HelpItem>
        <HelpItem term="Limpar filtros (x)">
          Aparece quando há busca ou status diferente do padrão. Volta para busca vazia e status Ativos.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista do servidor, útil quando outra pessoa acabou de cadastrar um fornecedor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Exporta a lista filtrada para PDF. Fica desabilitado quando não há registros.
        </HelpItem>
        <HelpItem term="Novo Fornecedor">
          Abre o popup de cadastro. O botão só aparece se o seu usuário tiver permissão de{' '}
          <strong>Incluir</strong> em fornecedores.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de fornecedores"
        description="Cada linha é um fornecedor. Clique nos títulos para ordenar."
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
              <td>Número do fornecedor dentro da empresa.</td>
            </tr>
            <tr>
              <td>Nome</td>
              <td>Nome ou razão social do fornecedor.</td>
            </tr>
            <tr>
              <td>Telefone</td>
              <td>Telefone fixo cadastrado.</td>
            </tr>
            <tr>
              <td>Celular</td>
              <td>Celular cadastrado.</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>E-mail de contato.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>Menu (⋮) com as operações permitidas para o seu usuário.</td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpItem term="Tabela vazia">
          Se aparecer “Nenhum fornecedor cadastrado”, confira se o filtro está em Ativos e se há busca ativa.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Menu de ações da linha"
        description="Abre pelo botão de três pontos (⋮) na coluna Ações."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Abre o popup com os dados do fornecedor para alteração. Exige permissão de <strong>Editar</strong>.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão. Prefira inativar fornecedores com compras ou contas vinculadas.
        </HelpItem>
        <HelpNote>
          As opções que aparecem dependem das suas permissões. Se uma ação não aparece, seu usuário não tem
          autorização para ela nesta tela.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Regras e permissões"
        description="Detalhes que evitam problemas no cadastro."
        icon={<ShieldCheck size={18} />}
        tone="danger"
      >
        <HelpItem term="Código automático">
          O código é gerado pelo sistema por empresa; não é preciso digitar.
        </HelpItem>
        <HelpItem term="Fornecedor em uso">
          Fornecedores com compras de insumo ou contas a pagar vinculadas não devem ser excluídos, para
          preservar o histórico. O correto é manter o cadastro e, se necessário, desativá-lo.
        </HelpItem>
        <HelpItem term="Permissões">
          Ver a tela depende da permissão de visualização. Incluir, editar e excluir dependem das permissões
          específicas do seu usuário.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Excluir um fornecedor é uma ação sem desfazer. Na dúvida, mantenha o cadastro e apenas pare de
          utilizá-lo.
        </HelpNote>
        <RefreshCw size={14} className="mr-1 inline" />
        <span className="text-sm">
          Dica: depois de cadastrar ou editar, confira o registro na lista antes de usá-lo em compras e
          contas.
        </span>
      </HelpSection>
    </HelpContent>
  );
}
