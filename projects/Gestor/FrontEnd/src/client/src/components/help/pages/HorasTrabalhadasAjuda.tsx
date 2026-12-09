import {
  Activity,
  AlertTriangle,
  Calendar,
  Clock,
  DollarSign,
  FileDown,
  Filter,
  Info,
  ListChecks,
  Printer,
  TrendingDown,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function HorasTrabalhadasAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Registra e acompanha as horas trabalhadas por usuário, cliente e serviço."
        icon={<Clock size={18} />}
      >
        <p>
          Cada lançamento tem data, horário de início e término, valor por hora e, opcionalmente,
          cliente. A tela soma horas e valores, mostra o calendário e permite gerar relatório em PDF.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem o período e os lançamentos exibidos."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="De / Até">
          Delimitam o período. Ao mudar a data inicial, a final é ajustada para o último dia do mesmo mês.
        </HelpItem>
        <HelpItem term="Usuário / Cliente / Serviço">
          Restringem a lista e os totais. A opção padrão considera todos.
        </HelpItem>
        <HelpItem term="Filtros (botão)">
          Mostra ou oculta o painel. O resumo do que está aplicado aparece no cabeçalho.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Indicadores"
        description="Os cartões abaixo dos filtros."
        icon={<DollarSign size={18} />}
      >
        <HelpItem term="Saldo Acumulado">
          Saldo de horas herdado do mês anterior (acumulado de Horas Excedidas), com o valor
          correspondente.
        </HelpItem>
        <HelpItem term="Total Horas Trabalhadas">
          Soma das horas dos lançamentos filtrados, com o valor bruto.
        </HelpItem>
        <HelpItem term="Total Abatido">
          Soma das horas e do valor abatidos no período, conforme os mesmos filtros.
        </HelpItem>
        <HelpItem term="Saldo Final">
          Total de horas trabalhadas somado ao saldo acumulado.
        </HelpItem>
        <HelpItem term="Valor Total">
          Valor bruto das horas menos o valor abatido.
        </HelpItem>
        <HelpItem term="Média Diária">
          Total de horas dividido pelos dias que tiveram lançamento.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Lançamentos"
        description="A tabela principal."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Colunas">
          Data, Horário, Horas, Valor/Hora, Total e Observações.
        </HelpItem>
        <HelpItem term="Ações da linha">
          Editar abre o lançamento preenchido; Excluir pede confirmação antes de remover.
        </HelpItem>
        <HelpItem term="Filtro por dia">
          Clicar em um dia do calendário restringe a tabela e os totais àquele dia. Clicar de novo, ou
          usar o botão <strong>limpar</strong>, remove o filtro.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Calendário"
        description="Visão do mês com horas e valores por dia."
        icon={<Calendar size={18} />}
      >
        <HelpItem term="Navegação">
          As setas mudam o mês exibido; elas não alteram o período dos filtros.
        </HelpItem>
        <HelpItem term="Cores">
          Sábado aparece em laranja, domingo em vermelho e feriados em roxo. Dias com lançamento mostram
          as horas e o valor.
        </HelpItem>
        <HelpItem term="Feriados">
          Inclui os feriados nacionais fixos e os móveis Sexta-feira Santa e Corpus Christi.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Gráfico"
        description="Variação diária de valor."
        icon={<Activity size={18} />}
        tone="neutral"
      >
        <p>
          A linha mostra o valor total lançado em cada dia do período filtrado.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Ações do topo da tela."
        icon={<Printer size={18} />}
      >
        <HelpItem term="Imprimir">
          Gera a impressão da lista filtrada.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega horas, abatimentos e horas excedidas do servidor.
        </HelpItem>
        <HelpItem term="Gerar PDF">
          Monta o relatório em PDF do período filtrado. Abre uma confirmação antes de exibir ou baixar.
        </HelpItem>
        <HelpItem term="Nova Hora">
          Abre o cadastro de um novo lançamento. Exige permissão de inclusão.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Como as horas são calculadas"
        description="Regras aplicadas pela tela."
        icon={<FileDown size={18} />}
        tone="neutral"
      >
        <HelpItem term="Horas do lançamento">
          Diferença entre o horário de término e o de início. Se o término for menor que o início,
          entende-se que o trabalho virou a meia-noite.
        </HelpItem>
        <HelpItem term="Total do lançamento">
          Horas multiplicadas pelo valor por hora, arredondado em duas casas.
        </HelpItem>
        <HelpItem term="Saldo final">
          Total de horas trabalhadas mais o saldo acumulado do mês anterior.
        </HelpItem>
        <HelpItem term="Valor do saldo">
          Com um serviço filtrado, usa o valor por hora desse serviço; sem filtro de serviço, usa a
          média das taxas dos lançamentos.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          <TrendingDown size={14} className="mx-1 inline" />
          <Info size={14} className="mx-1 inline" />
          Alterações e exclusões de lançamentos recalculam o acumulado de horas excedidas.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
