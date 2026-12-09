import {
  AlertTriangle,
  CalendarClock,
  Filter,
  ListChecks,
  MoreHorizontal,
  RefreshCw,
  Table2,
  Wallet,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function CondicoesPagamentoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É o cadastro das condições de pagamento: à vista ou parcelado, com prazos de vencimento e intervalo entre parcelas."
        icon={<Wallet size={18} />}
      >
        <p>
          Cada condição tem <strong>Código</strong> automático, <strong>Descrição</strong>, indicadores de{' '}
          <strong>À Vista</strong>, <strong>Parcelas</strong>, <strong>1º Vencimento</strong>,{' '}
          <strong>Intervalo</strong> e <strong>Ativo</strong>. As condições são depois associadas às formas de
          pagamento.
        </p>
        <HelpNote>
          Condição de pagamento é “como” se paga (à vista, 3x, 30/60/90). A forma é o “meio” (PIX, cartão,
          dinheiro). As duas se combinam nas vendas e encomendas.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo do uso"
        description="A ordem mais comum: cadastrar a condição e associá-la a uma forma."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Localize uma condição">
          Use a busca por descrição e o filtro de status (ativas, inativas ou todas).
        </HelpItem>
        <HelpItem term="2. Cadastre uma nova">
          Clique em <strong>Nova Condicao</strong> (só aparece com permissão de Incluir) e informe a descrição
          e as regras de parcelamento.
        </HelpItem>
        <HelpItem term="3. Edite quando precisar">
          No menu de ações da linha, use <strong>Editar</strong> para ajustar prazos, parcelas ou status.
        </HelpItem>
        <HelpItem term="4. Associe à forma">
          Na tela de Formas de Pagamento, expanda a forma desejada e use Gerenciar Condições para incluir esta
          condição.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Barra de título e filtros"
        description="O que cada controle do topo da tela faz."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Busca">
          Procura pela descrição da condição. Ignora acentos e maiúsculas/minúsculas.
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
        <HelpItem term="Nova Condicao">
          Abre o popup de cadastro. O botão só aparece com permissão de <strong>Incluir</strong>.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de condições"
        description="Cada linha é uma condição. Clique nos títulos para ordenar."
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
              <td>Número da condição dentro da empresa.</td>
            </tr>
            <tr>
              <td>Descrição</td>
              <td>Nome da condição (ex.: “À vista”, “3x sem juros”).</td>
            </tr>
            <tr>
              <td>À Vista</td>
              <td>“Sim” quando é pagamento no mesmo dia; nesse caso as colunas de parcelas ficam “-”.</td>
            </tr>
            <tr>
              <td>Parcelas</td>
              <td>Quantidade de parcelas da condição (quando não é à vista).</td>
            </tr>
            <tr>
              <td>1º Venc.</td>
              <td>Quantos dias após a venda vence a primeira parcela.</td>
            </tr>
            <tr>
              <td>Intervalo</td>
              <td>Quantos dias há entre uma parcela e a seguinte.</td>
            </tr>
            <tr>
              <td>Ativo</td>
              <td>“Sim” (verde) quando está em uso; “Nao” (vermelho) quando está inativa.</td>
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
          Abre o popup com os dados da condição. Exige permissão de <strong>Editar</strong>.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão. Prefira inativar condições já usadas em vendas.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Regras e permissões"
        description="Detalhes que evitam prazos errados no financeiro."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="Vencimentos">
          O primeiro vencimento conta os dias a partir da data da venda; o intervalo é a distância entre as
          parcelas. Esses campos alimentam os títulos a receber.
        </HelpItem>
        <HelpItem term="Condição em uso">
          Condições usadas em vendas devem ser inativadas em vez de excluídas, para preservar o histórico.
        </HelpItem>
        <HelpItem term="Permissões">
          Incluir, editar e excluir dependem das permissões do seu usuário.
        </HelpItem>
        <HelpNote>
          <CalendarClock size={14} className="mr-1 inline" />
          <RefreshCw size={14} className="mr-1 inline" />
          Dica: depois de cadastrar uma condição, associe-a a uma forma de pagamento para usá-la nas vendas.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
