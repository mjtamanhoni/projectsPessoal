import { DollarSign, Info, ListChecks } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function VendaProdutoReceberAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Registra o recebimento de uma venda de produtos."
        icon={<DollarSign size={18} />}
      >
        <p>
          Abre pela ação <strong>Receber</strong> em uma venda ainda não recebida. Mostra o número da
          venda, o cliente e o valor total.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do recebimento."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Venda">
          Identificação da venda e o valor total, apenas informativos.
        </HelpItem>
        <HelpItem term="Data de Recebimento *">
          Data do recebimento. Vem com a data atual.
        </HelpItem>
        <HelpItem term="Valor Recebido *">
          Valor recebido no formato de moeda. Vem preenchido com o valor total e deve ser maior que
          zero.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e efeitos"
        description="Como concluir ou cancelar."
        icon={<DollarSign size={18} />}
      >
        <HelpItem term="Receber">
          Registra o recebimento. Durante o envio, o botão mostra o estado de processamento.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem registrar.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Se o valor recebido diferir do valor total, abre uma revisão antes de concluir o
          recebimento.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
