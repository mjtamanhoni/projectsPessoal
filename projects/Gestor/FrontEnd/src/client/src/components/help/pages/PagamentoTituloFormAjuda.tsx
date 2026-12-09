import { AlertTriangle, CircleDollarSign, Copy, Info, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function PagamentoTituloFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Registra um pagamento (total ou parcial) de um título a pagar."
        icon={<CircleDollarSign size={18} />}
      >
        <p>
          Abre pela ação <strong>Informar Pagamento</strong>. Mostra o credor e um resumo de total, pago e
          saldo do título.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Você pode registrar vários pagamentos até quitar o saldo. A cada um, o status do título é
          recalculado.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Chave PIX"
        description="Aparece quando o título tem uma chave PIX cadastrada."
        icon={<Copy size={18} />}
        tone="neutral"
      >
        <HelpItem term="Copiar chave">
          Copia a chave PIX do credor.
        </HelpItem>
        <HelpItem term="Código PIX (copia e cola)">
          Gerado a partir da chave e do valor do pagamento informado. Pode ser copiado para pagar.
        </HelpItem>
        <HelpNote>
          O código PIX só é gerado depois que o valor do pagamento é preenchido.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do pagamento."
        icon={<CircleDollarSign size={18} />}
      >
        <HelpItem term="Data do Pagamento *">
          Data em que o pagamento foi feito. Vem com o dia de hoje.
        </HelpItem>
        <HelpItem term="Valor Pago *">
          Valor pago. Vem com o saldo devedor; deve ser maior que zero e não pode ultrapassar o saldo.
        </HelpItem>
        <HelpItem term="Forma de Pagamento">
          Texto livre (PIX, boleto, dinheiro etc.).
        </HelpItem>
        <HelpItem term="Observação">
          Anotação opcional sobre o pagamento.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e efeito"
        description="Como concluir."
        icon={<Save size={18} />}
        tone="danger"
      >
        <HelpItem term="Registrar Pagamento">
          Grava o pagamento. Se quitar o saldo, o título é baixado e o popup fecha.
        </HelpItem>
        <HelpItem term="Pagamento parcial">
          Se sobrar saldo, o popup continua aberto com os valores atualizados para lançar outro pagamento.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem registrar.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          O valor não pode ser maior que o saldo. Para corrigir um pagamento já lançado, exclua-o na expansão
          da linha; o status é recalculado.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
