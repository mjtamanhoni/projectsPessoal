import { AlertTriangle, Info, Scale } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ContaReceberRevisaoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Aparece quando o valor recebido é diferente do valor original da conta."
        icon={<Scale size={18} />}
      >
        <p>
          O popup mostra o valor informado, o valor original e a diferença. A partir daí você escolhe como
          tratar essa diferença antes de concluir a baixa.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Nada foi baixado ainda: a conta só é recebida depois que você escolhe uma das opções.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Valor maior que o original"
        description="Quando o valor efetivo ultrapassa o valor da conta."
        icon={<Scale size={18} />}
      >
        <HelpItem term="Lançar Diferença como Acréscimo">
          Soma a diferença aos acréscimos e baixa a conta pelo total. Bom para juros e multa.
        </HelpItem>
        <HelpItem term="Corrigir Valor">
          Fecha o popup e volta para a baixa para você informar outro valor.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Valor menor que o original"
        description="Quando o valor efetivo fica abaixo do valor da conta."
        icon={<Scale size={18} />}
      >
        <HelpItem term="Lançar Diferença como Desconto">
          Registra a diferença como desconto e baixa a conta.
        </HelpItem>
        <HelpItem term="Gerar Novo Lançamento">
          Baixa o valor recebido e cria uma nova conta com o valor restante, vinculada à original.
        </HelpItem>
        <HelpItem term="Corrigir Valor">
          Fecha o popup e volta para corrigir o valor informado.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Escolha com cuidado: a opção define como o valor será contabilizado. Não há desfazer direto — use
          estorno se precisar corrigir depois.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
