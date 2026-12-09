import { AlertTriangle, Info, ListChecks, Save, Timer } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function HoraTrabalhadaFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita uma hora trabalhada. Campos com asterisco (*) são obrigatórios."
        icon={<Timer size={18} />}
      >
        <p>
          Abre pelo botão <strong>Nova Hora</strong> ou pela ação <strong>Editar</strong>. No modo de
          edição, os campos já vêm preenchidos com o lançamento escolhido.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do lançamento."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Usuário *">
          Quem realizou o trabalho.
        </HelpItem>
        <HelpItem term="Serviço *">
          Serviço executado. Ao escolher, o valor por hora do serviço é preenchido automaticamente.
        </HelpItem>
        <HelpItem term="Data *">
          Data em que o serviço foi realizado.
        </HelpItem>
        <HelpItem term="Hora Início * / Hora Término *">
          Horário de início e de fim. Se o término for menor que o início, entende-se que o trabalho
          virou a meia-noite.
        </HelpItem>
        <HelpItem term="Valor/Hora (R$) *">
          Valor por hora. Vem do serviço, mas pode ser ajustado manualmente.
        </HelpItem>
        <HelpItem term="Cliente">
          Cliente atendido. Opcional.
        </HelpItem>
        <HelpItem term="Observações">
          Texto livre para anotações.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Cálculos automáticos"
        description="Campos apenas informativos."
        icon={<Timer size={18} />}
        tone="neutral"
      >
        <HelpItem term="Quantidade Horas">
          Diferença entre início e término, mostrada automaticamente.
        </HelpItem>
        <HelpItem term="Total (R$)">
          Quantidade de horas multiplicada pelo valor por hora.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e comportamento"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava o lançamento. Ao cadastrar um novo, o popup permanece aberto com os dados anteriores
          preenchidos e o foco na Data, para lançar o próximo rapidamente.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar. Alterações da edição são descartadas.
        </HelpItem>
        <HelpItem term="Validações">
          Usuário, serviço, data, horários e valor por hora são obrigatórios.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          <Info size={14} className="mx-1 inline" />
          Cada gravação recalcula os totais da tela e o acumulado de horas excedidas.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
