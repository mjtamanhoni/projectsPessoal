import { BarChart3, Info, ListChecks, RotateCcw, TrendingUp } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function HorasExcedidasAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Acompanha o saldo de horas excedidas acumulado por competência."
        icon={<TrendingUp size={18} />}
      >
        <p>
          Cada linha representa um mês de origem (competência) de um usuário, cliente e serviço. O
          acumulado é calculado automaticamente a partir das horas trabalhadas e abatidas; um ajuste
          manual pode ser somado para corrigir divergências.
        </p>
      </HelpSection>

      <HelpSection
        title="Saldo e evolução"
        description="Os cartões acima da lista."
        icon={<BarChart3 size={18} />}
        tone="neutral"
      >
        <HelpItem term="Saldo Acumulado Atual">
          Acumulado do registro mais recente, com o valor em reais calculado pelo valor por hora do
          serviço. Fica verde quando positivo e vermelho quando negativo.
        </HelpItem>
        <HelpItem term="Evolução do Saldo Acumulado">
          Gráfico de linha com o acumulado por competência. Aparece quando há mais de um registro.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Lista"
        description="Colunas exibidas."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Mês/Ano Origem">
          Competência de origem do saldo.
        </HelpItem>
        <HelpItem term="Usuário, Cliente, Serviço">
          Identificam de quem é o acumulado.
        </HelpItem>
        <HelpItem term="Ajuste Manual">
          Valor lançado manualmente. Quando é zero, aparece como traço.
        </HelpItem>
        <HelpItem term="Acumulado (h)">
          Saldo final da competência, já incluindo o ajuste manual. Verde quando positivo, vermelho
          quando negativo.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações"
        description="O que dá para fazer na tela."
        icon={<RotateCcw size={18} />}
        tone="neutral"
      >
        <HelpItem term="Ajustar">
          Abre o popup de ajuste em uma nova competência. Exige permissão de edição.
        </HelpItem>
        <HelpItem term="Editar">
          Abre o ajuste existente. No modo de edição, usuário, cliente, serviço e competência ficam
          travados.
        </HelpItem>
        <HelpItem term="Remover ajuste">
          Aparece no menu da linha somente quando existe ajuste manual. Zera o ajuste e volta a usar
          apenas o cálculo automático.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega os registros do servidor.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O acumulado automático depende dos lançamentos de horas e abatimentos; o ajuste manual é um
          complemento para correções pontuais.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
