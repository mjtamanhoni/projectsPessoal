import { FileDown, Info, ListChecks } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function HoraTrabalhadaPdfAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Pergunta se o relatório em PDF deve ser aberto em nova aba."
        icon={<FileDown size={18} />}
      >
        <p>
          Abre pelo botão <strong>Gerar PDF</strong>. O relatório já foi montado com o período e os
          filtros aplicados; aqui você só escolhe o que fazer com ele.
        </p>
      </HelpSection>

      <HelpSection
        title="O que o relatório contém"
        description="Resumo e lançamentos."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Resumo">
          Total Horas Trabalhadas, Valor Total (menos abatimentos) e Média Diária. Com um serviço
          filtrado, também mostra o saldo de horas, o valor por hora e as horas mínimas do serviço.
        </HelpItem>
        <HelpItem term="Lançamentos">
          Tabela com Data, Horário, Horas, Valor/Hora, Total e Observações, repetindo o cabeçalho em
          cada página.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Atenção ao comportamento de cada um."
        icon={<FileDown size={18} />}
      >
        <HelpItem term="Visualizar">
          Abre o PDF em uma nova aba.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o aviso e <strong>baixa</strong> o PDF em vez de abrir.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O X e o clique fora também fazem o download do arquivo. Para só ver o relatório, use{' '}
          <strong>Visualizar</strong>.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
