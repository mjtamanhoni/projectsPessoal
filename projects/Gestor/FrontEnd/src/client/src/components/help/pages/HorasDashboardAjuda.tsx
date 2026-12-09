import {
  Activity,
  BarChart3,
  Calculator,
  Calendar,
  DollarSign,
  Filter,
  Info,
  TrendingUp,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function HorasDashboardAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Resume as horas trabalhadas, os abatimentos e os valores do período."
        icon={<BarChart3 size={18} />}
      >
        <p>
          A tela reúne indicadores, calendário, gráficos e totais mensais calculados a partir dos
          lançamentos de horas trabalhadas e dos abatimentos, sempre respeitando os filtros.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem o período e os registros considerados."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Período">
          Use as setas ou os seletores de mês e ano. O padrão é o mês atual.
        </HelpItem>
        <HelpItem term="Usuário / Cliente / Serviço">
          Restringem os dados a um usuário, cliente ou serviço. A opção padrão considera todos.
        </HelpItem>
        <HelpItem term="Filtros (botão)">
          Mostra ou oculta o painel. O estado fica guardado na sessão e o resumo do que está aplicado
          aparece no cabeçalho.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Indicadores"
        description="Os seis cartões do topo."
        icon={<DollarSign size={18} />}
      >
        <HelpItem term="Saldo Acumulado">
          Saldo de horas herdado do mês anterior, vindo do acumulado de Horas Excedidas. Se não houver
          registro, fica em zero.
        </HelpItem>
        <HelpItem term="Total Horas Trabalhadas">
          Soma das horas lançadas no período filtrado.
        </HelpItem>
        <HelpItem term="Total Abatido">
          Soma das horas abatidas no período filtrado.
        </HelpItem>
        <HelpItem term="Saldo Final">
          Total de horas trabalhadas somado ao saldo acumulado.
        </HelpItem>
        <HelpItem term="Valor Total">
          Valor recebido pelas horas trabalhadas no período.
        </HelpItem>
        <HelpItem term="Média Diária">
          Total de horas dividido pelos dias que tiveram lançamento.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Calendário diário"
        description="Mostra o movimento de cada dia do mês."
        icon={<Calendar size={18} />}
        tone="neutral"
      >
        <p>
          Os dias com lançamento exibem as horas (no formato 8h30m) e o valor do dia. Os dias sem
          lançamento ficam esmaecidos.
        </p>
      </HelpSection>

      <HelpSection
        title="Gráficos e totais mensais"
        description="Evolução diária e mensal."
        icon={<Activity size={18} />}
      >
        <HelpItem term="Variação Diária (Horas e Valores)">
          Linhas com o total de cada dia no período.
        </HelpItem>
        <HelpItem term="Horas por Mês e Valores por Mês">
          Barras comparando os doze meses do ano selecionado.
        </HelpItem>
        <HelpItem term="Totais Mensais">
          Tabela com Horas, Valor, Abatido e Saldo de cada mês. O saldo fica verde quando positivo e
          vermelho quando negativo; a última linha traz o total do ano.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Ações do topo da tela."
        icon={<Calculator size={18} />}
        tone="neutral"
      >
        <HelpItem term="Simular projeção">
          Abre o popup que projeta o fechamento do mês a partir do que já foi trabalhado.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega os dados do período e dos filtros atuais.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          <TrendingUp size={14} className="mx-1 inline" />
          O saldo acumulado só deixa de ser zero quando existe um acumulado de horas excedidas no mês
          anterior para os filtros escolhidos.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
