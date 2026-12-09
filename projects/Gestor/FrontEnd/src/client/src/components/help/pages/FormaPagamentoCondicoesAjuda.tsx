import {
  AlertTriangle,
  CheckSquare,
  Link2,
  ListChecks,
  Save,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function FormaPagamentoCondicoesAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Define quais condições de pagamento podem ser usadas com esta forma de pagamento."
        icon={<Link2 size={18} />}
      >
        <p>
          O popup abre pelo botão <strong>Gerenciar Condições</strong> no painel expandido de uma forma de
          pagamento. Ele mostra as condições ativas para você marcar as que valem para aquela forma.
        </p>
        <HelpNote>
          Forma = meio (PIX, cartão, dinheiro); condição = como (à vista, 3x, 30/60/90). Aqui você diz quais
          “comos” aquele “meio” aceita.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Como usar"
        description="Passo a passo dentro do popup."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Lista de condições">
          Cada linha tem uma caixa de seleção, a descrição da condição e, ao lado, “(A Vista)” ou “(Nx – dias)”
          com o prazo/parcelamento.
        </HelpItem>
        <HelpItem term="Marcar / desmarcar">
          Clique na linha (ou na caixa) para alternar. As condições marcadas ficam associadas à forma quando
          você salvar.
        </HelpItem>
        <HelpItem term="Condições já associadas">
          Ao abrir, as condições que já estavam ligadas aparecem marcadas.
        </HelpItem>
        <HelpItem term="Salvar">
          Grava a associação. O painel da forma é recarregado e os chips passam a refletir a seleção.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem alterar as associações. As marcações feitas são descartadas.
        </HelpItem>
        <HelpNote>
          <CheckSquare size={14} className="mr-1 inline" />
          Só aparecem condições <strong>ativas</strong>. Se faltar alguma, ative-a na tela de Condições de
          Pagamento.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Cuidados"
        description="Detalhes que evitam combinações inválidas."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="Associação influencia o lançamento">
          As condições associadas são as que estarão disponíveis ao escolher esta forma em uma venda ou
          encomenda. Mantenha a combinação coerente com a realidade da empresa.
        </HelpItem>
        <HelpItem term="Permissão">
          A ação depende de permissão de <strong>Editar</strong> em formas de pagamento. Sem ela, o botão não
          aparece.
        </HelpItem>
        <HelpNote>
          <Save size={14} className="mr-1 inline" />
          Depois de salvar, confira os chips no painel da forma para confirmar que a seleção ficou correta.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
