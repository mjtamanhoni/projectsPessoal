import { CheckCircle, CircleDollarSign, Info, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ContaReceberBaixaAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Registra o recebimento (baixa) de uma conta a receber."
        icon={<CheckCircle size={18} />}
      >
        <p>
          Abre pela ação <strong>Baixar Conta</strong> no menu da linha. Mostra a descrição da conta e o
          valor original, e pede a data e o valor efetivamente recebidos.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          A data de recebimento já vem preenchida com o dia de hoje.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do recebimento."
        icon={<CircleDollarSign size={18} />}
      >
        <HelpItem term="Data de Recebimento *">
          Data em que o valor foi recebido.
        </HelpItem>
        <HelpItem term="Valor Recebido *">
          Valor efetivamente recebido. Já vem com o valor original; altere se necessário.
        </HelpItem>
        <HelpItem term="Desconto">
          Valor abatido do total. Reduz o valor efetivo da baixa.
        </HelpItem>
        <HelpItem term="Acréscimo">
          Valor somado ao total (juros, multa etc.). Aumenta o valor efetivo da baixa.
        </HelpItem>
        <HelpItem term="Valor efetivo">
          É calculado como <strong>Valor Recebido + Acréscimo − Desconto</strong>.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e conferência"
        description="Como concluir a baixa."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Receber">
          Confirma a baixa. Se o valor efetivo for igual ao original, a conta é recebida na hora.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem baixar a conta.
        </HelpItem>
        <HelpItem term="Diferença de valor">
          Se o valor efetivo for diferente do original, aparece a tela de revisão para decidir como tratar a
          diferença antes de concluir.
        </HelpItem>
        <HelpNote>
          Informe data e valor com atenção: depois da baixa, correções são feitas por estorno.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
