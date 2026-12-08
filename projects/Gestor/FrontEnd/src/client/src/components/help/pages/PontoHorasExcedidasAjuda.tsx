import {
  AlertTriangle,
  Calculator,
  Clock,
  Filter,
  Info,
  ListChecks,
  PlusCircle,
  RefreshCw,
  ShieldCheck,
  Table2,
  Timer,
} from 'lucide-react';
import {
  HelpContent,
  HelpFormula,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function PontoHorasExcedidasAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É o fechamento de horas extras do Ponto Eletrônico. Aqui você vê o excedente calculado pelas marcações e pode somar um ajuste manual quando precisar."
        icon={<Clock size={18} />}
      >
        <p>
          O sistema calcula o excedente automaticamente a partir das entradas e saídas do mês. Esta tela existe para
          você <strong>acrescentar uma hora extra manual</strong> a esse cálculo — por exemplo, uma hora autorizada que
          não foi batida no ponto ou um acerto combinado com o cliente.
        </p>
        <HelpNote>
          Esta tela <strong>não registra ponto</strong>. Para corrigir entrada, saída, data ou hora, use a tela{' '}
          <strong>Ponto Eletrônico · Marcações</strong>. Aqui você mexe somente no ajuste manual do excedente.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Barra de filtros"
        description="Fica no topo da tela. O período e os filtros escolhidos valem para os cards e para a tabela."
        icon={<Filter size={18} />}
      >
        <HelpItem term="Competência">
          É o mês/ano que está sendo consultado. O padrão é o mês atual. Ao trocar, a tela recarrega o excedente
          daquele mês para todos os colaboradores, clientes e serviços.
        </HelpItem>
        <HelpItem term="Usuário">
          Mostra apenas os registros do colaborador escolhido. Use o “x” do campo para voltar a ver todos.
        </HelpItem>
        <HelpItem term="Cliente">
          Mostra apenas os registros do cliente escolhido. Também pode ser limpo pelo “x”.
        </HelpItem>
        <HelpItem term="Serviço">
          Mostra apenas os registros do serviço escolhido. O valor/hora usado no cálculo vem desse serviço.
        </HelpItem>
        <HelpNote>
          Os filtros e a competência ficam salvos no navegador. Ao voltar para esta tela, o sistema tenta abrir com o
          mesmo recorte da última visita.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botão Lançar Horas"
        description="Fica no canto superior direito e abre o popup de ajuste manual."
        icon={<PlusCircle size={18} />}
        tone="neutral"
      >
        <HelpItem term="Lançar Horas">
          Abre o popup para informar usuário, cliente, serviço, competência e a quantidade de horas excedidas que
          será somada ao cálculo automático.
        </HelpItem>
        <HelpItem term="Permissão">
          O botão só aparece se o seu usuário tiver permissão de <strong>Incluir</strong> nesta tela. Sem essa
          permissão, a tela continua visível para consulta, mas não permite criar ajustes.
        </HelpItem>
        <HelpNote>
          O ajuste manual é uma linha por combinação de <strong>usuário + cliente + serviço + mês</strong>. Se já
          existir uma linha para essa combinação, o novo lançamento atualiza o valor existente em vez de duplicar.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Cards de totais"
        description="São os quatro quadros do topo. Eles resumem o que está filtrado na tela."
        icon={<Timer size={18} />}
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
              <td>Excedente Automático</td>
              <td>
                A parte do excedente que veio das marcações, já descontado o ajuste manual. Se o ajuste manual for
                maior que o excedente calculado, este card mostra <strong>00:00:00</strong>.
              </td>
            </tr>
            <tr>
              <td>Ajuste Manual</td>
              <td>Soma de todas as horas lançadas manualmente nesta tela, no período e filtros atuais.</td>
            </tr>
            <tr>
              <td>Total do Mês</td>
              <td>
                Soma do excedente automático com o ajuste manual. Pode passar de 24 horas; o campo não limita a um
                único dia.
              </td>
            </tr>
            <tr>
              <td>Valor Excedente</td>
              <td>
                Total do mês convertido em reais pelo <strong>valor/hora do serviço</strong>. Se o serviço estiver sem
                valor/hora, o valor fica zerado.
              </td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpNote>
          “Excedente automático” e “Ajuste manual” são somados para formar o “Total do Mês”. O ajuste manual{' '}
          <strong>não substitui</strong> o automático: ele acrescenta horas ao resultado.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Tabela Horas Excedidas do Período"
        description="Cada linha representa um colaborador em um cliente e serviço, dentro do mês consultado."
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
              <td>Usuário</td>
              <td>Colaborador dono daquele fechamento.</td>
            </tr>
            <tr>
              <td>Cliente</td>
              <td>Cliente para quem o serviço foi prestado.</td>
            </tr>
            <tr>
              <td>Serviço</td>
              <td>Serviço executado. É dele que vêm a base mensal e o valor/hora.</td>
            </tr>
            <tr>
              <td>Trabalhadas</td>
              <td>Horas reais encontradas pelos pares de entrada e saída no mês.</td>
            </tr>
            <tr>
              <td>Ajuste Manual</td>
              <td>Horas lançadas manualmente nesta tela. Quando não há ajuste, aparece “--”.</td>
            </tr>
            <tr>
              <td>Total Excedente</td>
              <td>
                O excedente final: automático (já descontando base e abatidas) mais o ajuste manual. É o valor usado
                no card “Total do Mês”.
              </td>
            </tr>
            <tr>
              <td>Valor</td>
              <td>Total Excedente multiplicado pelo valor/hora do serviço.</td>
            </tr>
            <tr>
              <td>Observações</td>
              <td>Texto livre gravado junto com o ajuste manual. Serve para registrar o motivo do acerto.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>
                O menu de três pontos permite <strong>Editar</strong> o ajuste ou <strong>Excluir</strong> (remover)
                o ajuste manual. As opções dependem das permissões de Editar e Excluir.
              </td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpNote>
          Se não houver nenhuma linha no período, a tabela mostra a mensagem de lista vazia. Isso normalmente
          significa que não houve marcações nem ajustes manuais para os filtros escolhidos.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botão Atualizar"
        description="Fica no canto direito, acima da tabela."
        icon={<RefreshCw size={18} />}
        tone="neutral"
      >
        <HelpItem term="Atualizar">
          Recarrega os dados sem mudar a competência nem os filtros. Use quando outra pessoa acabou de lançar uma
          marcação ou um ajuste. O ícone gira enquanto a consulta está em andamento.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Como o cálculo é feito"
        description="Entender a conta ajuda a conferir por que o total da tela é diferente do que você esperava."
        icon={<Calculator size={18} />}
        tone="danger"
      >
        <HelpFormula>
          Excedente automático = máx(0, Horas trabalhadas − Horas abatidas − Base do serviço)
          <br />
          Total excedente = Excedente automático + Ajuste manual
          <br />
          Valor = Total excedente × Valor/hora do serviço
        </HelpFormula>
        <HelpItem term="Horas trabalhadas">
          O sistema pareia cada <strong>Entrada</strong> com a <strong>Saída</strong> seguinte do mesmo dia, para o
          mesmo colaborador, cliente e serviço. Só pares completos viram horas. Se a saída for anterior à entrada, o
          sistema entende que virou o dia e soma 24 horas.
        </HelpItem>
        <HelpItem term="Horas abatidas">
          Vêm dos lançamentos de abatimento do mês para a mesma combinação de colaborador, cliente e serviço.
          Representam faltas, atrasos, folgas ou outros descontos.
        </HelpItem>
        <HelpItem term="Base do serviço">
          É a quantidade de horas mínimas cadastrada no serviço. Se o serviço não tiver base, a conta usa zero.
        </HelpItem>
        <HelpItem term="Ajuste manual">
          É somado depois que o excedente automático é calculado. O sistema não aceita valor negativo; se você
          digitar zero, o ajuste deixa de existir.
        </HelpItem>
        <HelpItem term="Arredondamento">
          As horas são controladas em segundos e arredondadas para exibição. Pequenas diferenças de segundos podem
          aparecer ao somar vários registros.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Se o Total Excedente parecer estranho, confira a tela de <strong>Marcações</strong> do mesmo mês: entradas
          sem saída, saídas sem entrada, serviços sem valor/hora ou base zerada costumam ser a causa.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Permissões e cuidados"
        description="O que cada perfil pode fazer e o que evitar."
        icon={<ShieldCheck size={18} />}
        tone="neutral"
      >
        <HelpItem term="Incluir">
          Permite abrir o popup e lançar um novo ajuste manual.
        </HelpItem>
        <HelpItem term="Editar">
          Permite abrir um ajuste existente e alterar as horas ou as observações.
        </HelpItem>
        <HelpItem term="Excluir">
          Permite remover o ajuste manual de uma linha. O cálculo automático continua.
        </HelpItem>
        <HelpNote>
          <ListChecks size={14} className="mr-1 inline" />
          Antes de lançar, confirme se o ajuste não foi batido no ponto. Lançar manual e ter a marcação no ponto
          conta a hora duas vezes.
        </HelpNote>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O ajuste manual não altera as marcações originais. Ele é apenas uma camada somada ao excedente calculado.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
