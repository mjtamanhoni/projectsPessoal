import { Calculator, Clock, DollarSign, Info } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function HorasDashboardSimulacaoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Projeta o total de horas e de valor ao final do mês."
        icon={<Calculator size={18} />}
      >
        <p>
          Abre pelo botão <strong>Simular projeção</strong> (ícone de calculadora) no Dashboard Horas.
          O resultado é apenas uma estimativa e não grava nada.
        </p>
      </HelpSection>

      <HelpSection
        title="Entradas"
        description="Parâmetros usados na projeção."
        icon={<Clock size={18} />}
        tone="neutral"
      >
        <HelpItem term="Horas previstas / dia">
          Quantas horas devem ser trabalhadas por dia. Usa máscara de tempo (padrão 08:00:00).
        </HelpItem>
        <HelpItem term="Valor da hora (R$)">
          Valor usado para estimar o total financeiro restante.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Como o cálculo é feito"
        description="Da esquerda para a direita, o que entra na conta."
        icon={<DollarSign size={18} />}
      >
        <HelpItem term="Dias úteis restantes">
          Conta de segunda a sexta, de hoje até o fim do mês quando o mês é o atual; para outros meses,
          conta todos os dias úteis.
        </HelpItem>
        <HelpItem term="Horas restantes">
          Dias úteis restantes multiplicados pelas horas previstas por dia.
        </HelpItem>
        <HelpItem term="Valor restante">
          Horas restantes multiplicadas pelo valor da hora.
        </HelpItem>
        <HelpItem term="Total projetado">
          Horas e valor já realizados no mês somados ao restante simulado.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          A base realizada vem dos indicadores do dashboard: horas trabalhadas e valor recebido no mês
          selecionado.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
