import { Calculator, Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function HoraAbatidaFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um abatimento. Campos com asterisco (*) são obrigatórios."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Novo Abatimento</strong> ou pela ação <strong>Editar</strong>. No modo
          de edição, os campos já vêm preenchidos.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do abatimento."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Usuário *">
          Usuário a quem o abatimento se refere.
        </HelpItem>
        <HelpItem term="Cliente *">
          Cliente relacionado ao abatimento.
        </HelpItem>
        <HelpItem term="Serviço *">
          Serviço do abatimento. Ao escolher, o valor por hora do serviço é preenchido automaticamente.
        </HelpItem>
        <HelpItem term="Data do Abatimento *">
          Data em que o abatimento ocorre.
        </HelpItem>
        <HelpItem term="Valor a Abater (R$) *">
          Valor em reais que será descontado.
        </HelpItem>
        <HelpItem term="Valor/Hora (R$) *">
          Taxa usada para converter o valor em horas. Vem do serviço, mas pode ser ajustada.
        </HelpItem>
        <HelpItem term="Observações">
          Anotação livre.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Cálculo automático"
        description="Campo apenas informativo."
        icon={<Calculator size={18} />}
      >
        <HelpItem term="Horas Equivalente">
          Resultado de <strong>Valor a Abater dividido pelo Valor/Hora</strong>. É esse valor que aparece
          na coluna Horas e entra nos totais.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Se mudar o valor por hora, as horas equivalentes são recalculadas na hora. Confira a taxa antes
          de salvar.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava o abatimento. A lista e os totais são atualizados.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar. Alterações da edição são descartadas.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
