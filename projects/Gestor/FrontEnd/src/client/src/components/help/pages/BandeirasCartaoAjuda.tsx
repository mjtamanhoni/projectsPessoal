import {
  AlertTriangle,
  CreditCard,
  Filter,
  Image,
  ListChecks,
  MoreHorizontal,
  RefreshCw,
  Table2,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function BandeirasCartaoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É o cadastro das bandeiras de cartão aceitas nos pagamentos. As bandeiras aparecem quando um pagamento em cartão é registrado."
        icon={<CreditCard size={18} />}
      >
        <p>
          Cada bandeira tem <strong>Código</strong> automático, <strong>Nome</strong>, uma{' '}
          <strong>Imagem</strong> opcional e um <strong>Status</strong>. A imagem pode ser usada para
          identificar a bandeira visualmente.
        </p>
        <HelpNote>
          Cadastre as bandeiras antes de registrar pagamentos em cartão, para poder selecioná-las no
          lançamento.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo do uso"
        description="A ordem mais comum: localizar, cadastrar ou editar e conferir."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Localize uma bandeira">
          Use a busca por nome e o filtro de status (ativas, inativas ou todas).
        </HelpItem>
        <HelpItem term="2. Cadastre uma nova">
          Clique em <strong>Nova Bandeira</strong> (só aparece com permissão de Incluir) e informe o nome,
          opcionalmente a imagem e o status.
        </HelpItem>
        <HelpItem term="3. Edite quando precisar">
          No menu de ações da linha, use <strong>Editar</strong> para corrigir nome, imagem ou status.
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
          Procura pelo nome da bandeira. Ignora acentos e maiúsculas/minúsculas.
        </HelpItem>
        <HelpItem term="Filtro de Status">
          Alterna entre <strong>Ativos</strong>, <strong>Inativos</strong> e <strong>Todos</strong>. O padrão
          é Ativos.
        </HelpItem>
        <HelpItem term="Limpar filtros (x)">
          Volta a busca para vazio e o status para Ativos.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista do servidor.
        </HelpItem>
        <HelpItem term="Nova Bandeira">
          Abre o popup de cadastro. O botão só aparece com permissão de <strong>Incluir</strong>.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de bandeiras"
        description="Cada linha é uma bandeira. Clique nos títulos para ordenar."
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
              <td>Número da bandeira dentro da empresa.</td>
            </tr>
            <tr>
              <td>Nome</td>
              <td>Nome da bandeira.</td>
            </tr>
            <tr>
              <td>Imagem</td>
              <td>Miniatura da imagem cadastrada. Sem imagem, mostra “-”.</td>
            </tr>
            <tr>
              <td>Status</td>
              <td>“Ativo” (verde) quando está em uso; “Inativo” (vermelho) quando está desativada.</td>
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
          Abre o popup com os dados da bandeira. Exige permissão de <strong>Editar</strong>.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão. Prefira inativar bandeiras já usadas em pagamentos.
        </HelpItem>
        <HelpNote>
          Se uma ação não aparece no menu, seu usuário não tem a permissão correspondente nesta tela.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Imagem e regras"
        description="Detalhes sobre a imagem e o uso da bandeira."
        icon={<Image size={18} />}
        tone="danger"
      >
        <HelpItem term="Imagem opcional">
          A imagem é carregada do computador no popup de cadastro e é convertida em miniatura. Ela não é
          obrigatória.
        </HelpItem>
        <HelpItem term="Uso em pagamentos">
          Bandeiras inativas deixam de aparecer nas seleções de pagamento, mas continuam no histórico de
          pagamentos já registrados.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Evite duplicar bandeiras. Antes de cadastrar, confira na busca se ela já existe.
        </HelpNote>
        <RefreshCw size={14} className="mr-1 inline" />
        <span className="text-sm">
          Dica: depois de cadastrar, confira a bandeira na lista antes de usá-la em pagamentos.
        </span>
      </HelpSection>
    </HelpContent>
  );
}
