import { Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ServicoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um serviço. Campos com asterisco (*) são obrigatórios."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Novo Serviço</strong> ou pela ação <strong>Editar</strong>. No modo de
          edição, os campos já vêm preenchidos.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do serviço."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Nome *">
          Nome do serviço. Aparece nas listas e nos lançamentos de horas.
        </HelpItem>
        <HelpItem term="Valor/Hora (R$) *">
          Valor cobrado por hora. É usado como padrão ao lançar horas e abatimentos deste serviço.
        </HelpItem>
        <HelpItem term="Horas Mínimas *">
          Carga horária mínima no formato de tempo, com padrão 00:00:00. Aceita horas acima de 24.
          Serve de referência para o cálculo de saldo quando o serviço é filtrado.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava o serviço. A lista é recarregada.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar. Alterações da edição são descartadas.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          As horas mínimas não bloqueiam o lançamento de horas; elas apenas indicam a carga esperada.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
