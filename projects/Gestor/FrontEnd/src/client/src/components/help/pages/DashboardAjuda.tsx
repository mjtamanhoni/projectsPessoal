import {
  Activity,
  BarChart3,
  DollarSign,
  Filter,
  Info,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function DashboardAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Mostra uma visão geral das finanças no período selecionado."
        icon={<BarChart3 size={18} />}
      >
        <p>
          A tela reúne indicadores de contas a receber e a pagar e gráficos de evolução. Tudo é calculado a
          partir das contas cadastradas e dos filtros aplicados.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Controle o período e a situação considerada."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Data Início / Data Fim">
          Delimitam o período analisado. O padrão é o mês atual.
        </HelpItem>
        <HelpItem term="Status">
          <strong>Aberto</strong> considera só contas pendentes; <strong>Baixado</strong> só as já
          recebidas/pagas; <strong>Ambos</strong> considera tudo. O padrão é Ambos.
        </HelpItem>
        <HelpItem term="Limpar">
          Volta as datas para o mês atual e o status para Ambos.
        </HelpItem>
        <HelpItem term="Filtros (botão)">
          Mostra ou oculta o painel de filtros.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Indicadores"
        description="Os quatro cartões do topo."
        icon={<DollarSign size={18} />}
      >
        <HelpItem term="A Receber">
          Total a receber, com quantidade de contas pendentes e, se houver, quantas estão atrasadas.
        </HelpItem>
        <HelpItem term="A Pagar">
          Total a pagar, com quantidade de contas pendentes e quantas estão atrasadas.
        </HelpItem>
        <HelpItem term="Saldo">
          Diferença entre o total a receber e o total a pagar no período. Fica verde quando positivo e
          vermelho quando negativo.
        </HelpItem>
        <HelpItem term="Realizado">
          Soma do que já foi efetivamente recebido e pago.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Gráficos"
        description="Evolução por mês."
        icon={<TrendingUp size={18} />}
      >
        <HelpItem term="Receitas e despesas">
          Comparam os valores por mês no período selecionado.
        </HelpItem>
        <HelpItem term="Aberto x Baixado">
          Mostram, mês a mês, quanto está em aberto e quanto já foi recebido/pago.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          <TrendingDown size={14} className="mx-1 inline" />
          <Activity size={14} className="mx-1 inline" />
          O Saldo é uma previsão (a receber menos a pagar) e não representa o saldo bancário real.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
