import {
  AlertTriangle,
  Filter,
  ListChecks,
  MoreHorizontal,
  RefreshCw,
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

export function ClientesAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É o cadastro de clientes da empresa. Tudo que depende de um cliente (vendas, contas a receber, encomendas, relatórios) usa os registros feitos aqui."
        icon={<Users size={18} />}
      >
        <p>
          Cada cliente guarda identificação, contato e endereço. O <strong>Código</strong> é gerado
          automaticamente pela empresa e é o que aparece nas outras telas e nos relatórios.
        </p>
        <HelpNote>
          Mantenha o CPF/CNPJ e o celular corretos: eles são usados na busca rápida e podem ser exigidos em
          documentos e relatórios.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo do uso"
        description="A ordem mais comum: localizar, cadastrar ou editar e conferir."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Localize um cliente">
          Use a busca por nome, celular, e-mail, CPF/CNPJ ou endereço. O filtro de status define se você vê
          ativos, inativos ou todos.
        </HelpItem>
        <HelpItem term="2. Cadastre um novo">
          Clique em <strong>Novo Cliente</strong> (só aparece com permissão de Incluir) e preencha o
          formulário. Ao salvar, a lista é atualizada.
        </HelpItem>
        <HelpItem term="3. Edite ou ajuste o status">
          No menu de ações da linha use <strong>Editar</strong>, <strong>Ativar</strong> ou{' '}
          <strong>Inativar</strong>, conforme a permissão.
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
          Procura em nome, celular, e-mail, CPF/CNPJ, endereço, bairro e cidade. Ignora acentos e
          maiúsculas/minúsculas.
        </HelpItem>
        <HelpItem term="Filtro de Status">
          <strong>Ativos</strong> mostra só clientes em uso; <strong>Inativos</strong> mostra os
          desativados; <strong>Todos</strong> mostra os dois. O padrão é Ativos.
        </HelpItem>
        <HelpItem term="Limpar filtros (x)">
          Aparece quando há busca ou status diferente do padrão. Volta para busca vazia e status Ativos.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista do servidor, útil quando outra pessoa acabou de cadastrar um cliente.
        </HelpItem>
        <HelpItem term="Imprimir">
          Exporta a lista filtrada para PDF. Fica desabilitado quando não há registros.
        </HelpItem>
        <HelpItem term="Novo Cliente">
          Abre o popup de cadastro. O botão só aparece se o seu usuário tiver permissão de{' '}
          <strong>Incluir</strong> em clientes.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de clientes"
        description="Cada linha é um cliente. Clique nos títulos para ordenar."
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
              <td>Número do cliente dentro da empresa.</td>
            </tr>
            <tr>
              <td>Nome</td>
              <td>Nome do cliente (pessoa ou razão social).</td>
            </tr>
            <tr>
              <td>CPF/CNPJ</td>
              <td>Documento do cliente. Aparece “-” quando não informado.</td>
            </tr>
            <tr>
              <td>Celular</td>
              <td>Número de celular cadastrado.</td>
            </tr>
            <tr>
              <td>Endereço</td>
              <td>Endereço completo montado com logradouro, número, bairro, cidade e UF.</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>E-mail de contato.</td>
            </tr>
            <tr>
              <td>Horas/dia</td>
              <td>Jornada diária prevista (HH:MM:SS). Aparece “-” quando não informada.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>Menu (⋮) com as operações permitidas para o seu usuário.</td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpItem term="Tabela vazia">
          Se aparecer “Nenhum cliente cadastrado”, confira se o filtro está em Ativos e se há busca ativa.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Menu de ações da linha"
        description="Abre pelo botão de três pontos (⋮) na coluna Ações."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Abre o popup com os dados do cliente para alteração. Exige permissão de <strong>Editar</strong>.
        </HelpItem>
        <HelpItem term="Inativar / Ativar">
          Alterna o status do cliente. Inativar não apaga o histórico: o cliente deixa de aparecer no filtro
          Ativos, mas continua nos relatórios e registros antigos.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão. Use com cautela e apenas para cadastros sem movimentação.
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
          O código é gerado pelo sistema por empresa; não é preciso digitar. Por isso, não informe código no
          cadastro.
        </HelpItem>
        <HelpItem term="Cliente em uso">
          Clientes com vendas, contas ou encomendas vinculadas devem ser inativados em vez de excluídos, para
          preservar o histórico.
        </HelpItem>
        <HelpItem term="Permissões">
          Ver a tela depende da permissão de visualização. Incluir, editar e excluir dependem das permissões
          específicas do seu usuário — sem elas, os botões e ações não aparecem.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Excluir um cliente é uma ação sem desfazer. Na dúvida, prefira Inativar.
        </HelpNote>
        <RefreshCw size={14} className="mr-1 inline" />
        <span className="text-sm">
          Dica: depois de cadastrar ou editar, confira o registro na lista antes de usá-lo em vendas e
          relatórios.
        </span>
      </HelpSection>
    </HelpContent>
  );
}
