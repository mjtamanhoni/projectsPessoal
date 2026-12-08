import {
  AlertTriangle,
  BarChart3,
  CalendarDays,
  Clock,
  DollarSign,
  HelpCircle,
  ListChecks,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function PontoEletronicoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É o relógio de ponto da empresa. Aqui você registra a hora que o colaborador entrou e saiu em cada serviço e, a partir disso, o sistema monta o fechamento do mês."
        icon={<Clock size={18} />}
      >
        <p>
          Cada marcação guarda <strong>quem</strong> bateu o ponto, <strong>para qual cliente</strong>, em
          qual <strong>serviço</strong>, <strong>em que dia e hora</strong> e se foi uma <strong>Entrada</strong>{' '}
          ou uma <strong>Saída</strong>. O sistema junta os pares de entrada e saída do mesmo dia para descobrir
          quantas horas foram trabalhadas.
        </p>
        <HelpItem term="Competência">
          É o mês que está sendo consultado. Ao trocar o mês, todas as marcações, o fechamento, o calendário e o
          gráfico passam a mostrar aquele período. O mês escolhido fica salvo para a próxima vez que você abrir a
          tela.
        </HelpItem>
        <HelpItem term="Uma linha por serviço">
          O fechamento e as marcações são organizados por combinação de <strong>colaborador + cliente + serviço</strong>.
          É isso que permite calcular a base mensal de horas de cada serviço separadamente.
        </HelpItem>
        <HelpNote>
          Use esta tela no dia a dia para registrar os pontos e, no fechamento do mês, para conferir horas
          trabalhadas, faltas/atrasos abatidos, horas excedentes e o valor a pagar.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo do uso"
        description="A ordem abaixo é a mais comum: registrar primeiro e conferir depois."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Escolha o mês">
          Na barra do topo, selecione a competência (mês/ano). É nesse mês que as marcações serão lançadas e
          conferidas.
        </HelpItem>
        <HelpItem term="2. Filtre (opcional)">
          Se quiser ver só um colaborador ou só um cliente, use os campos de filtro. Os totais, as tabelas, o
          calendário e o gráfico passam a considerar apenas o que foi filtrado.
        </HelpItem>
        <HelpItem term="3. Registre as marcações">
          Clique em <strong>Nova Marcação</strong> e informe colaborador, cliente, serviço, data, hora e o tipo
          (Entrada ou Saída). Repita para cada batida de ponto do dia.
        </HelpItem>
        <HelpItem term="4. Confira o fechamento">
          A tabela <strong>Fechamento Mensal</strong> mostra, por serviço, a base contratada, o que foi trabalhado,
          o que foi abatido, o excedente e o valor acumulado.
        </HelpItem>
        <HelpItem term="5. Use o calendário">
          Clique em um dia do calendário para filtrar as marcações daquele dia. Clique no mesmo dia de novo para
          limpar o filtro.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Barra de título e filtros"
        description="O que cada controle do topo da tela faz."
        icon={<HelpCircle size={18} />}
        tone="neutral"
      >
        <HelpItem term="Campo do mês">
          Mostra e permite trocar a competência. É o seletor de mês/ano ao lado do título da página.
        </HelpItem>
        <HelpItem term="Filtro por Usuário">
          Deixa visíveis apenas as marcações e totais do colaborador escolhido. Use o “x” do campo para voltar a
          ver todos.
        </HelpItem>
        <HelpItem term="Filtro por Cliente">
          Deixa visíveis apenas as marcações e totais do cliente escolhido. Também pode ser limpo pelo “x”.
        </HelpItem>
        <HelpItem term="Nova Marcação">
          Abre o popup de lançamento. O botão só aparece se o seu usuário tiver permissão de <strong>Incluir</strong>{' '}
          nesta tela.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Cards de totais"
        description="São o resumo do mês inteiro (ou do que estiver filtrado). Todos os valores são recalculados a cada marcação incluída, editada ou excluída."
        icon={<Timer size={18} />}
      >
        <HelpItem term="Base Mensal">
          Total de horas que os serviços contratados exigem no mês. Funciona como a “meta” de horas do colaborador.
        </HelpItem>
        <HelpItem term="Horas Trabalhadas">
          Soma real das horas entre cada Entrada e sua Saída correspondente.
        </HelpItem>
        <HelpItem term="Horas Abatidas">
          Horas descontadas do colaborador (faltas, atrasos, folgas etc.). Normalmente vêm dos lançamentos de
          abatimento do módulo de horas.
        </HelpItem>
        <HelpItem term="Horas Excedentes">
          É o que passou da meta: <strong>trabalhadas − abatidas − base do serviço</strong>. Quando dá positivo,
          virou hora extra. Abaixo do total aparece o valor em dinheiro dessas horas.
        </HelpItem>
        <HelpItem term="Valor Acumulado no Mês">
          Soma em reais das horas excedentes (excedente × valor/hora do serviço). O texto pequeno mostra quantos
          serviços entraram no cálculo.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela Fechamento Mensal"
        description="Mostra o resultado do mês serviço por serviço. Passe o mouse nos títulos para ordenar."
        icon={<DollarSign size={18} />}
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
              <td>Usuário</td>
              <td>Colaborador dono daquele fechamento.</td>
            </tr>
            <tr>
              <td>Cliente</td>
              <td>Cliente para quem o serviço foi prestado.</td>
            </tr>
            <tr>
              <td>Serviço</td>
              <td>Serviço executado. É ele que define o valor/hora e a base mensal.</td>
            </tr>
            <tr>
              <td>Base</td>
              <td>Horas previstas/contratadas para o serviço no mês.</td>
            </tr>
            <tr>
              <td>Trabalhadas</td>
              <td>Horas efetivamente cumpridas, somando os pares de Entrada e Saída.</td>
            </tr>
            <tr>
              <td>Abatidas</td>
              <td>Horas descontadas (falta, atraso, folga etc.).</td>
            </tr>
            <tr>
              <td>Excedente</td>
              <td>
                Resultado de <strong>trabalhadas − abatidas − base</strong>. Em vermelho quando passa da meta
                (hora extra).
              </td>
            </tr>
            <tr>
              <td>Valor Acumulado</td>
              <td>Excedente multiplicado pelo valor/hora do serviço, em reais.</td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpItem term="Botão Recalcular (↻)">
          Refaz a conta do fechamento sem sair da tela. Útil quando outra pessoa acabou de lançar algo.
        </HelpItem>
        <HelpItem term="Rodapé da tabela">
          Repete os totais de Base, Trabalhadas, Abatidas, Excedentes e Valor Acumulado para você conferir de
          relance.
        </HelpItem>
        <HelpNote>
          Se a coluna Excedente estiver em branco ou zerada, significa que o colaborador cumpriu exatamente a base
          do serviço. Valores negativos indicam que faltou cumprir horas.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Tabela Marcações"
        description="Lista todas as batidas de ponto do período, da mais recente para a mais antiga conforme a ordenação escolhida."
        icon={<Clock size={18} />}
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
              <td>Data</td>
              <td>Dia em que a marcação aconteceu.</td>
            </tr>
            <tr>
              <td>Hora</td>
              <td>Horário exato da batida (entrada ou saída).</td>
            </tr>
            <tr>
              <td>Tipo</td>
              <td>
                <strong>Entrada</strong> (verde) ou <strong>Saída</strong> (laranja). O sistema usa isso para
                calcular as horas.
              </td>
            </tr>
            <tr>
              <td>Usuário</td>
              <td>Quem bateu o ponto.</td>
            </tr>
            <tr>
              <td>Cliente</td>
              <td>Cliente vinculado ao serviço daquela marcação.</td>
            </tr>
            <tr>
              <td>Serviço</td>
              <td>Serviço em que a hora foi trabalhada.</td>
            </tr>
            <tr>
              <td>Local</td>
              <td>
                Quando a marcação tem localização, aparece o link <strong>Mapa</strong>, que abre o ponto no Google
                Maps em outra aba. Sem localização, mostra “-”.
              </td>
            </tr>
            <tr>
              <td>Foto</td>
              <td>
                Miniatura da foto tirada no momento (quando houver). Clique nela para ver a foto ampliada, com
                usuário, data/hora e link do mapa.
              </td>
            </tr>
            <tr>
              <td>Observações</td>
              <td>Anotação livre feita no lançamento.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>
                Ícones de <strong>Editar</strong> (lápis) e <strong>Excluir</strong> (lixeira) da marcação,
                conforme a sua permissão.
              </td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpItem term="Chip do dia">
          Quando você filtra um dia no calendário, aparece um selo <strong>Dia dd/mm</strong> com um “−”. Clique nele
          para remover o filtro do dia e voltar a ver o mês inteiro.
        </HelpItem>
        <HelpItem term="Botão Atualizar (↻)">
          Recarrega a lista de marcações e o fechamento. Use depois de lançar algo em outra aba ou dispositivo.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Calendário do mês"
        description="Dá uma visão rápida de quais dias tiveram horas e de quanto valeram. As cores ajudam a identificar fins de semana e feriados."
        icon={<CalendarDays size={18} />}
        tone="neutral"
      >
        <HelpItem term="Dia com horas">
          Mostra o total de horas do dia e, abaixo, o valor em reais calculado com o valor/hora do serviço.
        </HelpItem>
        <HelpItem term="Sábado (laranja)">
          Dia de fim de semana. Se tiver horas, o destaque fica mais forte.
        </HelpItem>
        <HelpItem term="Domingo (vermelho)">
          Dia de descanso semanal. Se tiver horas, indica trabalho no domingo.
        </HelpItem>
        <HelpItem term="Feriado (roxo)">
          Feriado nacional (a lista já inclui feriados móveis como Sexta-feira Santa e Corpus Christi). O nome do
          feriado aparece no próprio dia.
        </HelpItem>
        <HelpItem term="Clicar em um dia">
          Filtra a tabela de Marcações para aquele dia. Clicar novamente no mesmo dia limpa o filtro.
        </HelpItem>
        <HelpItem term="Setas ‹ ›">
          Voltam e avançam o mês do calendário e do gráfico. Elas também mudam a competência da tela.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Gráfico Valor Diário"
        description="Mostra a evolução do valor (em reais) acumulado em cada dia do mês."
        icon={<BarChart3 size={18} />}
      >
        <HelpItem term="Linha verde">
          Cada ponto é o valor das horas daquele dia. Passe o mouse sobre a linha para ver o dia e o valor exato.
        </HelpItem>
        <HelpItem term="Eixo horizontal">
          Dias do mês. O eixo vertical mostra os valores em reais.
        </HelpItem>
        <HelpItem term="Sem marcações">
          Se o período não tiver horas, aparece a mensagem “Sem marcações no período” no lugar do gráfico.
        </HelpItem>
        <HelpNote>
          O gráfico usa a mesma competência e os mesmos filtros de usuário e cliente das tabelas.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Regras importantes"
        description="Detalhes que evitam erros no fechamento."
        icon={<ShieldCheck size={18} />}
        tone="danger"
      >
        <HelpItem term="Entrada em aberto">
          Toda Entrada precisa de uma Saída. Se um dia ficar só com entrada, o sistema avisa no popup de lançamento
          e oferece o botão <strong>Fechar dia anterior</strong>.
        </HelpItem>
        <HelpItem term="Saída sem entrada">
          Uma Saída lançada sem a Entrada correspondente não forma horas. Confira o par antes de salvar.
        </HelpItem>
        <HelpItem term="Permissões">
          Ver a tela depende da permissão de visualização do módulo. Incluir, editar e excluir marcações dependem
          das permissões específicas do seu usuário — sem elas, os botões não aparecem.
        </HelpItem>
        <HelpItem term="Recálculo automático">
          Incluir, editar ou excluir uma marcação refaz o fechamento do mês. Não é preciso recalcular na mão, mas o
          botão ↻ está disponível para forçar a atualização.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Excluir uma marcação muda as horas do dia e o valor acumulado do mês. Use com atenção.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
