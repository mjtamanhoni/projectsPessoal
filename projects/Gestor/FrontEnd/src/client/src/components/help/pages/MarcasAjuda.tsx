import {
  AlertTriangle,
  Filter,
  ListChecks,
  MoreHorizontal,
  RefreshCw,
  Table2,
  Tags,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function MarcasAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É o cadastro de marcas usadas nos produtos e insumos. A marca ajuda a identificar e organizar o que a empresa compra e vende."
        icon={<Tags size={18} />}
      >
        <p>
          Cada marca tem um <strong>Código</strong> automático, um <strong>Nome</strong> e um indicador de{' '}
          <strong>Ativo</strong>. A marca aparece nos cadastros de produto e insumo para classificação.
        </p>
        <HelpNote>
          Marcas inativas continuam existindo no histórico, mas deixam de aparecer nas seleções do dia a dia.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo do uso"
        description="A ordem mais comum: localizar, cadastrar ou editar e conferir."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Localize uma marca">
          Use a busca por nome e o filtro de status (ativas, inativas ou todas).
        </HelpItem>
        <HelpItem term="2. Cadastre uma nova">
          Clique em <strong>Nova Marca</strong> (só aparece com permissão de Incluir) e informe o nome.
        </HelpItem>
        <HelpItem term="3. Edite ou inative">
          No menu de ações da linha, use <strong>Editar</strong> para corrigir ou desmarcar “Ativo” para
          inativar.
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
          Procura pelo nome da marca. Ignora acentos e maiúsculas/minúsculas.
        </HelpItem>
        <HelpItem term="Filtro de Status">
          Alterna entre <strong>Ativas</strong>, <strong>Inativas</strong> e <strong>Todas</strong>. O padrão
          é Ativas.
        </HelpItem>
        <HelpItem term="Limpar filtros (x)">
          Aparece quando há busca ou status diferente do padrão. Volta para busca vazia e status Ativas.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista do servidor.
        </HelpItem>
        <HelpItem term="Nova Marca">
          Abre o popup de cadastro. O botão só aparece com permissão de <strong>Incluir</strong>.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de marcas"
        description="Cada linha é uma marca. Clique nos títulos para ordenar."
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
              <td>Número da marca dentro da empresa.</td>
            </tr>
            <tr>
              <td>Nome</td>
              <td>Nome da marca.</td>
            </tr>
            <tr>
              <td>Ativo</td>
              <td>“Sim” (verde) quando a marca está em uso; “Não” (vermelho) quando está inativa.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>Menu (⋮) com Editar e Excluir, conforme permissão.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Menu de ações da linha"
        description="Abre pelo botão de três pontos (⋮) na coluna Ações."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Abre o popup com o nome e o status da marca. Exige permissão de <strong>Editar</strong>.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão. Prefira inativar marcas vinculadas a produtos ou insumos.
        </HelpItem>
        <HelpNote>
          Se uma ação não aparece no menu, seu usuário não tem a permissão correspondente nesta tela.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Regras e permissões"
        description="Detalhes que evitam problemas no cadastro."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="Nome único na prática">
          Evite cadastrar a mesma marca duas vezes. Antes de criar, confira na busca se ela já existe.
        </HelpItem>
        <HelpItem term="Marca em uso">
          Marcas vinculadas a produtos ou insumos devem ser inativadas em vez de excluídas, para não quebrar
          referências.
        </HelpItem>
        <HelpItem term="Permissões">
          Incluir, editar e excluir dependem das permissões do seu usuário.
        </HelpItem>
        <HelpNote>
          <RefreshCw size={14} className="mr-1 inline" />
          Dica: depois de cadastrar, confira a marca na lista antes de usá-la em produtos e insumos.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
