import {
  Activity,
  AlertTriangle,
  BarChart3,
  Filter,
  Info,
  LayoutDashboard,
  PieChart,
  RefreshCw,
  Timer,
  TrendingUp,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function PontoDashboardAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É o painel de resultados do Ponto Eletrônico. Em vez de lançar marcações, aqui você analisa o que já foi registrado: horas, excedentes e valores, no ano, no mês e no dia."
        icon={<LayoutDashboard size={18} />}
      >
        <p>
          A tela junta as marcações de entrada/saída e o fechamento mensal em números e gráficos. Serve para
          responder perguntas como: “quantas horas o time trabalhou este mês?”, “quanto de hora extra houve no
          ano?”, “quem mais trabalhou?” e “quais serviços consomem mais horas?”.
        </p>
        <HelpNote>
          Esta tela é somente de consulta. Para corrigir ou lançar uma marcação, use a tela{' '}
          <strong>Ponto Eletrônico – Marcações</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Barra de filtros"
        description="Fica logo abaixo do título. O que você escolher aqui vale para todos os cards e gráficos da tela."
        icon={<Filter size={18} />}
      >
        <HelpItem term="Mês">
          Mês de referência. Afeta principalmente o card “Horas no Mês”, os cards de valor do mês e o gráfico
          “Horas por Dia”.
        </HelpItem>
        <HelpItem term="Ano">
          Ano de referência. A lista vai de três anos atrás até dois anos à frente do ano atual. Afeta os totais
          anuais, a evolução mensal, a distribuição por usuário e as horas por serviço.
        </HelpItem>
        <HelpItem term="Resumo Usuário · Cliente · Serviços">
          Mostra, em texto, quais filtros estão ativos. Quando aparece <strong>Todos</strong>, significa que aquele
          filtro não está sendo usado.
        </HelpItem>
        <HelpItem term="Botão da lupa">
          Abre (e recolhe) o painel de filtros com os campos Usuário, Cliente e Serviço. Escolher um deles restringe
          todos os números e gráficos.
        </HelpItem>
        <HelpItem term="Retrair">
          Fecha o painel de filtros. Os filtros escolhidos continuam valendo.
        </HelpItem>
        <HelpNote>
          Os filtros e o mês/ano escolhidos ficam salvos para a próxima vez que você abrir o dashboard.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botão Atualizar"
        description="Fica no canto superior direito, ao lado do título."
        icon={<RefreshCw size={18} />}
        tone="neutral"
      >
        <HelpItem term="Atualizar (↻)">
          Recarrega os dados do dashboard sem mudar os filtros. Use quando alguém acabou de lançar ou editar uma
          marcação em outra aba/dispositivo. O ícone gira enquanto busca as informações.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Cards de indicadores (KPIs)"
        description="São os 12 quadros do topo. Cada um mostra um número fechado do período. Passe o mouse para conferir o título."
        icon={<TrendingUp size={18} />}
      >
        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Card</th>
              <th scope="col">O que mostra</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Horas no Ano</td>
              <td>Total de horas trabalhadas no ano selecionado (respeitando os filtros).</td>
            </tr>
            <tr>
              <td>Horas no Mês</td>
              <td>Total de horas trabalhadas no mês e ano selecionados.</td>
            </tr>
            <tr>
              <td>Horas Hoje</td>
              <td>
                Horas trabalhadas no dia de hoje. Só faz sentido quando o ano selecionado é o ano atual; em outro
                ano, tende a ficar zerado.
              </td>
            </tr>
            <tr>
              <td>Excedente no Ano</td>
              <td>Soma das horas extras (o que passou da base) no ano.</td>
            </tr>
            <tr>
              <td>Excedente no Mês</td>
              <td>Soma das horas extras no mês selecionado.</td>
            </tr>
            <tr>
              <td>Valor Excedente Ano</td>
              <td>Horas extras do ano convertidas em reais (excedente × valor/hora do serviço).</td>
            </tr>
            <tr>
              <td>Valor Excedente Mes</td>
              <td>Horas extras do mês convertidas em reais.</td>
            </tr>
            <tr>
              <td>Valor Trabalhado Ano</td>
              <td>Valor de todas as horas trabalhadas no ano (horas × valor/hora do serviço).</td>
            </tr>
            <tr>
              <td>Valor Trabalhado Mes</td>
              <td>Valor de todas as horas trabalhadas no mês.</td>
            </tr>
            <tr>
              <td>Valor Hoje</td>
              <td>Valor das horas trabalhadas hoje. Como no card de horas, depende do ano atual.</td>
            </tr>
            <tr>
              <td>Dias Trabalhados</td>
              <td>Quantidade de dias do ano que tiveram pelo menos uma hora registrada.</td>
            </tr>
            <tr>
              <td>Media Diaria</td>
              <td>Média de horas por dia trabalhado no ano (total do ano ÷ dias trabalhados).</td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpNote>
          “Excedente” é hora além da base. “Valor Trabalhado” é o valor de todas as horas, não só das extras.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Gráfico Evolução Mensal"
        description="Mostra o comportamento do ano inteiro, mês a mês, no ano selecionado."
        icon={<BarChart3 size={18} />}
      >
        <HelpItem term="Barras verdes (Trabalhadas)">
          Altura das barras = horas trabalhadas em cada mês. É a comparação principal entre os meses.
        </HelpItem>
        <HelpItem term="Linha azul (Base)">
          Quantidade de horas previstas/contratadas (base) em cada mês, vinda do fechamento.
        </HelpItem>
        <HelpItem term="Linha laranja (Excedentes)">
          Horas extras de cada mês. Quando a linha laranja sobe, houve mais hora extra.
        </HelpItem>
        <HelpItem term="Passe o mouse">
          Mostra os valores exatos do mês apontado. A legenda abaixo do gráfico identifica cada série.
        </HelpItem>
        <HelpNote>
          Leitura rápida: barra acima da linha azul indica mês com hora extra; barra abaixo indica mês com horas
          faltando em relação à base.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Gráfico Horas por Dia"
        description="Mostra as horas trabalhadas em cada dia do mês selecionado."
        icon={<Activity size={18} />}
      >
        <HelpItem term="Área verde">
          Quanto mais alta a área naquele dia, mais horas foram trabalhadas. Dias sem marcação ficam na base.
        </HelpItem>
        <HelpItem term="Eixo horizontal">
          Dias do mês (os rótulos aparecem a cada dois dias para não poluir). Passe o mouse para ver o dia e o total
          exato.
        </HelpItem>
        <HelpNote>
          Como o gráfico usa o mês e o ano escolhidos, troque o mês na barra de filtros para comparar períodos.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Distribuição por Usuário"
        description="Gráfico de rosca que mostra a fatia de horas de cada colaborador no ano selecionado."
        icon={<PieChart size={18} />}
        tone="neutral"
      >
        <HelpItem term="Fatias coloridas">
          Cada cor representa um colaborador. Quanto maior a fatia, maior a participação dele no total de horas.
        </HelpItem>
        <HelpItem term="Legenda">
          Abaixo do gráfico, associa cada cor ao nome do colaborador. Passe o mouse na fatia para ver as horas.
        </HelpItem>
        <HelpItem term="Sem dados no período">
          Quando ninguém tem horas no período/filtros escolhidos, aparece essa mensagem no lugar do gráfico.
        </HelpItem>
        <HelpNote>
          Esse gráfico considera o ano inteiro (com os filtros aplicados), não apenas o mês selecionado.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Horas por Serviço"
        description="Barras horizontais que ranqueiam os serviços que mais consumiram horas no ano."
        icon={<Timer size={18} />}
      >
        <HelpItem term="Tamanho da barra">
          Quanto maior a barra, mais horas aquele serviço somou no ano. As barras já vêm ordenadas da maior para a
          menor.
        </HelpItem>
        <HelpItem term="Nome do serviço">
          Fica no eixo vertical, à esquerda. Passe o mouse na barra para ver o total de horas com precisão.
        </HelpItem>
        <HelpItem term="Sem dados no período">
          Aparece quando não há horas para os filtros escolhidos.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Como os números são calculados"
        description="Entender isso ajuda a conferir se o dashboard está batendo com a tela de Marcações."
        icon={<Info size={18} />}
        tone="danger"
      >
        <HelpItem term="Horas trabalhadas">
          O sistema pareia cada <strong>Entrada</strong> com a <strong>Saída</strong> seguinte no mesmo dia, para o
          mesmo colaborador, cliente e serviço. Só os pares completos viram horas.
        </HelpItem>
        <HelpItem term="Base, abatidas e excedente">
          Vêm do fechamento mensal do ponto: <strong>excedente = trabalhadas − abatidas − base do serviço</strong>.
        </HelpItem>
        <HelpItem term="Valores em reais">
          Usam o <strong>valor/hora cadastrado no serviço</strong>. Mudar o valor/hora do serviço altera os valores
          mostrados aqui.
        </HelpItem>
        <HelpItem term="Escopo de cada bloco">
          Cards anuais, evolução mensal, distribuição por usuário e horas por serviço olham o <strong>ano</strong>.
          Cards de mês e “Horas por Dia” olham o <strong>mês</strong>. Cards “Hoje” olham o <strong>dia atual</strong>.
        </HelpItem>
        <HelpItem term="Filtros">
          Usuário, cliente e serviço reduzem tudo ao recorte escolhido. “Todos” significa sem recorte.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Se um número parecer estranho, confira a tela de Marcações do mesmo mês: entradas sem saída, saídas sem
          entrada ou serviços com valor/hora zerado costumam ser a causa.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
