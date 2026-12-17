import {
  AlertTriangle,
  BarChart3,
  Calculator,
  Download,
  FileSpreadsheet,
  Filter,
  Info,
  ListChecks,
  Printer,
  ShieldCheck,
  Table2,
  TrendingUp,
} from 'lucide-react';
import {
  HelpContent,
  HelpFormula,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function PontoRelatoriosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É a central de relatórios do Ponto Eletrônico. Aqui você consulta, compara e exporta as horas e os valores já registrados."
        icon={<BarChart3 size={18} />}
      >
        <p>
          A tela reúne quatro visões do mesmo período: <strong>Marcações</strong> (lista detalhada de entradas e
          saídas), <strong>Diário</strong> (horas e valor por dia), <strong>Mensal</strong> (fechamento por
          colaborador, cliente e serviço) e <strong>Anual</strong> (os doze meses do ano).
        </p>
        <HelpNote>
          Esta tela é somente de consulta e exportação. Para lançar ou corrigir uma entrada/saída, use{' '}
          <strong>Ponto Eletrônico · Marcações</strong>. Para acrescentar horas extras manuais, use{' '}
          <strong>Ponto Eletrônico · Horas Excedidas</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Tipos de relatório"
        description="Ficam no topo da tabela. O tipo escolhido muda a tabela, mas não os cards nem os gráficos."
        icon={<FileSpreadsheet size={18} />}
      >
        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Tipo</th>
              <th scope="col">O que mostra</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Marcações</td>
              <td>
                Lista cada entrada e saída do mês, com data, hora, colaborador, cliente, serviço, tipo e
                observações. Não tem linha de total.
              </td>
            </tr>
            <tr>
              <td>Diário</td>
              <td>
                Mostra uma linha para cada par de entrada e saída de cada dia, com as horas trabalhadas e o valor do
                dia. Dia, Horas e Valor aparecem uma vez por dia, centralizados. Só entram dias com horas ou valor; o
                relatório tem linha de total.
              </td>
            </tr>
            <tr>
              <td>Mensal</td>
              <td>
                Mostra o fechamento por colaborador, cliente e serviço: base, horas trabalhadas, abatidas, ajuste
                manual, excedente e valor do excedente.
              </td>
            </tr>
            <tr>
              <td>Anual</td>
              <td>
                Mostra os doze meses do ano escolhido, com horas trabalhadas, base, abatidas, excedentes e valor.
                Meses sem movimento aparecem zerados.
              </td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpNote>
          O tipo selecionado fica salvo no navegador. Ao voltar para esta tela, o sistema tenta reabrir no mesmo
          relatório da última visita.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Barra de filtros"
        description="Fica abaixo do título. Competência, usuário, cliente e serviço valem para os cards, os gráficos e a tabela."
        icon={<Filter size={18} />}
      >
        <HelpItem term="Competência">
          É o mês/ano de referência, escolhido no seletor de mês. É dela que saem o ano e o mês usados na consulta.
          No relatório <strong>Anual</strong>, a tabela mostra o ano inteiro; o mês escolhido continua afetando os
          cards mensais e o gráfico diário.
        </HelpItem>
        <HelpItem term="Usuário">
          Restringe os dados ao colaborador escolhido. Use o “x” do campo para limpar e voltar a ver todos.
        </HelpItem>
        <HelpItem term="Cliente">
          Restringe os dados ao cliente escolhido. O popup de seleção permite buscar pelo nome e também pode ser
          limpo pelo “x”.
        </HelpItem>
        <HelpItem term="Serviço">
          Restringe os dados ao serviço escolhido. O valor/hora usado nos valores vem do cadastro desse serviço.
        </HelpItem>
        <HelpNote>
          Os filtros e a competência ficam salvos no navegador. A consulta é refeita automaticamente sempre que você
          troca o tipo, a competência ou qualquer filtro.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Cards de indicadores"
        description="São os oito quadros do topo. Eles mostram um resumo do período e não mudam quando você troca o tipo de relatório."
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
              <td>Total de horas trabalhadas no ano da competência, já com os filtros aplicados.</td>
            </tr>
            <tr>
              <td>Horas no Mês</td>
              <td>Total de horas trabalhadas no mês e ano escolhidos.</td>
            </tr>
            <tr>
              <td>Horas no Dia</td>
              <td>
                Horas trabalhadas no dia de hoje. Só faz sentido quando o ano selecionado é o ano atual; o mês
                escolhido não altera este card.
              </td>
            </tr>
            <tr>
              <td>Valor no Ano</td>
              <td>Valor de todas as horas trabalhadas no ano (horas × valor/hora do serviço), não apenas das extras.</td>
            </tr>
            <tr>
              <td>Valor no Mês</td>
              <td>Valor de todas as horas trabalhadas no mês escolhido.</td>
            </tr>
            <tr>
              <td>Valor no Dia</td>
              <td>Valor das horas trabalhadas hoje. Como no card de horas, depende do ano atual.</td>
            </tr>
            <tr>
              <td>Excedente no Ano</td>
              <td>
                Soma das horas extras do ano. O excedente já inclui o ajuste manual lançado em Horas Excedidas.
              </td>
            </tr>
            <tr>
              <td>Excedente no Mês</td>
              <td>Soma das horas extras do mês escolhido, também com o ajuste manual incluído.</td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpNote>
          “Valor no Ano/Mês/Dia” é o valor do trabalho, não o valor do excedente. “Excedente” é a hora que passou da
          base. Para ver o valor financeiro do excedente, use o relatório Mensal ou a tela Horas Excedidas.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Gráficos"
        description="Ficam acima da tabela. Eles usam os mesmos filtros dos cards."
        icon={<BarChart3 size={18} />}
      >
        <HelpItem term="Evolução Anual">
          Mostra o ano escolhido, mês a mês. As <strong>barras</strong> representam horas trabalhadas; a{' '}
          <strong>linha</strong> representa o valor das horas trabalhadas. Passe o mouse para ver os valores exatos.
        </HelpItem>
        <HelpItem term="Evolução Diária">
          Mostra as horas trabalhadas em cada dia do mês escolhido. Dias sem trabalho aparecem na base do gráfico.
          Passe o mouse para ver o dia e o total.
        </HelpItem>
        <HelpNote>
          A linha “Valor” do gráfico anual é o valor das horas trabalhadas, não o valor do excedente. O valor do
          excedente aparece no relatório Mensal.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Tabela do relatório"
        description="Muda conforme o tipo escolhido. O título e a contagem de registros acompanham o período e os filtros."
        icon={<Table2 size={18} />}
      >
        <HelpItem term="Marcações">
          Colunas: Data, Hora, Usuário, Cliente, Serviço, Tipo (Entrada ou Saída) e Observações. É a lista detalhada
          do mês, sem linha de total.
        </HelpItem>
        <HelpItem term="Diário">
          Colunas: Dia, Hr. Entrada, Hr. Saída, Horas e Valor. Cada dia pode ter várias linhas, uma para cada par de
          entrada e saída; <strong>Dia</strong>, <strong>Horas</strong> e <strong>Valor</strong> aparecem uma vez por
          dia, centralizados. Mostra apenas dias com horas ou valor e fecha com uma linha <strong>TOTAL</strong>. Aqui,
          “Valor” é o valor das horas trabalhadas naquele dia.
        </HelpItem>
        <HelpItem term="Mensal">
          Colunas: Usuário, Cliente, Serviço, Base, Trabalhadas, Abatidas, Ajuste, Excedente e Valor. O{' '}
          <strong>Ajuste</strong> é a hora manual; o <strong>Excedente</strong> é o total (automático + ajuste); o{' '}
          <strong>Valor</strong> é o excedente × valor/hora. Tem linha <strong>TOTAL</strong>.
        </HelpItem>
        <HelpItem term="Anual">
          Colunas: Mês, Trabalhadas, Base, Abatidas, Excedentes e Valor, com os doze meses e linha{' '}
          <strong>TOTAL</strong>. O <strong>Excedente</strong> inclui o ajuste manual; o <strong>Valor</strong> aqui é
          o valor das horas trabalhadas, não o valor do excedente.
        </HelpItem>
        <HelpItem term="Saldo Excedido do Mês anterior">
          Aparece acima do <strong>Resumo do Mês</strong> em todos os tipos de relatório: mostra o total de horas
          excedidas do mês anterior à competência e o valor calculado dessas horas (horas × valor/hora do serviço),
          respeitando os filtros de usuário, cliente e serviço.
        </HelpItem>
        <HelpNote>
          Quando não há registros para o recorte, a tabela mostra “Nenhum registro encontrado para o periodo” e os
          botões de exportação ficam desabilitados.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botões CSV e Imprimir"
        description="Ficam no canto superior direito, ao lado do título da página."
        icon={<Download size={18} />}
      >
        <HelpItem term="CSV">
          Exporta a tabela atual, com o cabeçalho e a linha de total quando existir. O arquivo usa ponto e vírgula
          como separador e codificação compatível com o Excel em português; o nome inclui o tipo e a competência.
        </HelpItem>
        <HelpItem term="Imprimir">
          Gera um PDF com o título do relatório, a data de emissão, a quantidade de registros e a tabela atual,
          incluindo o total quando houver. O PDF abre em visualização para você imprimir ou salvar.
        </HelpItem>
        <HelpNote>
          <Printer size={14} className="mr-1 inline" />
          Os dois botões respeitam o tipo de relatório e os filtros atuais e ficam desabilitados quando a tabela está
          vazia.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Como os números são calculados"
        description="Ajuda a conferir por que um total do relatório é diferente do esperado."
        icon={<Calculator size={18} />}
        tone="danger"
      >
        <HelpFormula>
          Excedente = máx(0, Horas trabalhadas − Horas abatidas − Base do serviço) + Ajuste manual
          <br />
          Valor do excedente = Excedente × Valor/hora do serviço
          <br />
          Valor trabalhado = Horas trabalhadas × Valor/hora do serviço
        </HelpFormula>
        <HelpItem term="Horas trabalhadas">
          O sistema pareia cada <strong>Entrada</strong> com a <strong>Saída</strong> seguinte do mesmo dia, para o
          mesmo colaborador, cliente e serviço. Só pares completos viram horas. Se a saída for anterior à entrada, o
          sistema entende que virou o dia e soma 24 horas.
        </HelpItem>
        <HelpItem term="Base do serviço">
          É a quantidade de horas mínimas cadastrada no serviço. Se o serviço não tiver base, a conta usa zero.
        </HelpItem>
        <HelpItem term="Horas abatidas">
          Vêm dos lançamentos de abatimento do mês para a mesma combinação de colaborador, cliente e serviço.
        </HelpItem>
        <HelpItem term="Ajuste manual">
          É a hora extra lançada em <strong>Horas Excedidas</strong>. Ela é somada ao excedente automático e aparece
          na coluna “Ajuste” do relatório Mensal.
        </HelpItem>
        <HelpItem term="Valor/hora">
          Vem do cadastro do serviço. Mudar o valor/hora do serviço altera os valores dos relatórios e dos cards.
        </HelpItem>
        <HelpItem term="Arredondamento">
          As horas são controladas em segundos e exibidas como <strong>HH:MM:SS</strong>; os valores em reais são
          arredondados para duas casas. Pequenas diferenças podem aparecer ao somar vários registros.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Se um número parecer estranho, confira a tela de <strong>Marcações</strong> do mesmo mês: entradas sem
          saída, saídas sem entrada, serviços sem valor/hora ou base zerada costumam ser a causa.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Cuidados ao usar"
        description="O que a tela faz e o que ela não faz."
        icon={<ShieldCheck size={18} />}
        tone="neutral"
      >
        <HelpItem term="Não altera dados">
          Nenhum botão desta tela muda marcações, abatimentos ou ajustes manuais. Ela apenas consulta e exporta.
        </HelpItem>
        <HelpItem term="Escopo dos cards">
          Os cards e gráficos usam o ano e o mês da competência, além dos filtros. O tipo de relatório escolhido não
          muda os cards.
        </HelpItem>
        <HelpItem term="Anual x Mensal">
          O relatório Anual é a visão dos doze meses do ano. O Mensal é o fechamento detalhado do mês escolhido. Use o
          Mensal quando precisar conferir colaborador, cliente e serviço.
        </HelpItem>
        <HelpNote>
          <ListChecks size={14} className="mr-1 inline" />
          Antes de exportar ou imprimir, confira o tipo de relatório, a competência e os filtros. O arquivo sai
          exatamente com o recorte que está na tela.
        </HelpNote>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Não há botão “Atualizar” nesta tela. Para refazer a consulta, troque o tipo ou um filtro; os dados também
          são recarregados ao reabrir a página.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
