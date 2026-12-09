import {
  AlertTriangle,
  ChevronDown,
  CreditCard,
  Filter,
  Link2,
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

export function FormasPagamentoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É o cadastro das formas de pagamento (dinheiro, cartão, PIX, boleto etc.) e a ligação delas com as condições de pagamento (à vista, parcelado)."
        icon={<CreditCard size={18} />}
      >
        <p>
          Cada forma tem <strong>Código</strong> automático, <strong>Descrição</strong>, uma{' '}
          <strong>Classificação</strong> (tipo do meio de pagamento) e um <strong>Status</strong>. Ao expandir
          uma linha, você associa as condições de pagamento que podem ser usadas com aquela forma.
        </p>
        <HelpNote>
          Forma de pagamento é o “meio” (PIX, cartão, dinheiro). Condição de pagamento é “como” (à vista, 3x).
          As duas se combinam nas vendas e encomendas.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo do uso"
        description="A ordem mais comum: cadastrar a forma, associar condições e conferir."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Localize uma forma">
          Use a busca por descrição e o filtro de status (ativas, inativas ou todas).
        </HelpItem>
        <HelpItem term="2. Cadastre uma nova">
          Clique em <strong>Nova Forma</strong> (só aparece com permissão de Incluir) e informe a descrição, a
          classificação e o status.
        </HelpItem>
        <HelpItem term="3. Associe condições">
          Expanda a linha (seta ▸) e use <strong>Gerenciar Condições</strong> para marcar quais condições de
          pagamento valem para aquela forma.
        </HelpItem>
        <HelpItem term="4. Imprima, se precisar">
          O botão de impressora no topo gera um PDF da lista filtrada, incluindo as condições associadas.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Barra de título e filtros"
        description="O que cada controle do topo da tela faz."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Busca">
          Procura pela descrição da forma de pagamento.
        </HelpItem>
        <HelpItem term="Filtro de Status">
          Alterna entre <strong>Ativas</strong>, <strong>Inativas</strong> e <strong>Todas</strong>. O padrão
          é Ativas.
        </HelpItem>
        <HelpItem term="Limpar filtros (x)">
          Volta a busca para vazio e o status para Ativas.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista do servidor.
        </HelpItem>
        <HelpItem term="Nova Forma">
          Abre o popup de cadastro. O botão só aparece com permissão de <strong>Incluir</strong>.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de formas de pagamento"
        description="Cada linha é uma forma. Clique nos títulos para ordenar."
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
              <td>Número da forma dentro da empresa.</td>
            </tr>
            <tr>
              <td>Descrição</td>
              <td>Nome da forma de pagamento.</td>
            </tr>
            <tr>
              <td>Classificação</td>
              <td>Tipo do meio de pagamento (Dinheiro, Cartão de Crédito, PIX etc.).</td>
            </tr>
            <tr>
              <td>Ativo</td>
              <td>“Sim” (verde) quando está em uso; “Nao” (vermelho) quando está inativa.</td>
            </tr>
            <tr>
              <td>Expandir</td>
              <td>Seta que abre o painel com as condições de pagamento associadas.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>Menu (⋮) com Editar e Excluir, conforme permissão.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Painel de condições associadas"
        description="Abre ao expandir a linha da forma."
        icon={<Link2 size={18} />}
      >
        <HelpItem term="Chips de condições">
          Mostram as condições já associadas. Ao lado de cada uma aparece “(A Vista)” ou “(Nx)”, indicando o
          tipo de parcelamento.
        </HelpItem>
        <HelpItem term="Gerenciar Condições">
          Abre o popup com a lista de condições de pagamento para marcar/desmarcar as que valem para esta
          forma. Exige permissão de <strong>Editar</strong>.
        </HelpItem>
        <HelpItem term="Nenhuma condição associada">
          Quando não há vínculo, o painel mostra essa mensagem. Use Gerenciar Condições para incluir.
        </HelpItem>
        <HelpNote>
          Se uma condição não aparecer no popup, confira se ela está ativa na tela de Condições de Pagamento.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Menu de ações da linha"
        description="Abre pelo botão de três pontos (⋮) na coluna Ações."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Abre o popup com os dados da forma. Exige permissão de <strong>Editar</strong>.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão. Prefira inativar formas já usadas em pagamentos.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Regras e permissões"
        description="Detalhes que evitam problemas nas vendas e encomendas."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="Classificação">
          A classificação orienta relatórios e integrações. Escolha o tipo mais próximo do meio real (por
          exemplo, PIX para transferências instantâneas).
        </HelpItem>
        <HelpItem term="Forma em uso">
          Formas usadas em pagamentos devem ser inativadas em vez de excluídas, para preservar o histórico.
        </HelpItem>
        <HelpItem term="Permissões">
          Incluir, editar, excluir e gerenciar condições dependem das permissões do seu usuário.
        </HelpItem>
        <HelpNote>
          <ChevronDown size={14} className="mr-1 inline" />
          <RefreshCw size={14} className="mr-1 inline" />
          Dica: depois de associar condições, expanda a linha e confira os chips antes de usar a forma em uma
          venda.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
