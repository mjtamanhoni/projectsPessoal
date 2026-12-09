import { AlertTriangle, DollarSign, ListChecks } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpSection,
} from '@/components/ui/HelpContent';

export function VendaProdutoRevisaoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Revisa o recebimento quando o valor informado difere do valor original."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <p>
          Abre após o recebimento quando o valor efetivo é maior ou menor que o valor total da venda.
          O título indica se o valor é maior ou menor que o original.
        </p>
      </HelpSection>

      <HelpSection
        title="Informações exibidas"
        description="Comparação entre os valores."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Valor informado / original">
          Mostra o valor efetivo informado e o valor original da venda.
        </HelpItem>
        <HelpItem term="Diferença">
          Valor da diferença entre o informado e o original, em reais.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e efeitos"
        description="Opções conforme o caso."
        icon={<DollarSign size={18} />}
      >
        <HelpItem term="Lançar Diferença como Acréscimo">
          Aparece quando o valor é maior. Soma a diferença ao acréscimo e conclui o recebimento.
        </HelpItem>
        <HelpItem term="Lançar Diferença como Desconto">
          Aparece quando o valor é menor. Soma a diferença ao desconto e conclui o recebimento.
        </HelpItem>
        <HelpItem term="Gerar Novo Lançamento">
          Aparece quando o valor é menor. Conclui o recebimento e gera um lançamento do restante em
          contas a receber.
        </HelpItem>
        <HelpItem term="Corrigir Valor">
          Fecha a revisão para ajustar o valor antes de receber novamente.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
