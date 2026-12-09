import {
  AlertTriangle,
  Info,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function CondicaoPagamentoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="É a confirmação de exclusão de uma condição de pagamento selecionada na tabela."
        icon={<Trash2 size={18} />}
      >
        <p>
          O popup abre pela ação <strong>Excluir</strong> do menu da linha. A condição só é removida depois que
          você confirma.
        </p>
      </HelpSection>

      <HelpSection
        title="O que acontece ao confirmar"
        description="Entenda o efeito da exclusão."
        icon={<Info size={18} />}
        tone="neutral"
      >
        <HelpItem term="Remoção definitiva">
          Ao confirmar, o cadastro da condição é excluído. Esta ação não tem desfazer.
        </HelpItem>
        <HelpItem term="Associações">
          As associações dessa condição com formas de pagamento também deixam de valer.
        </HelpItem>
        <HelpItem term="Condição em uso">
          Se a condição já foi usada em vendas, prefira inativá-la para preservar o histórico e os
          vencimentos.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem excluir. A condição permanece como estava.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Para esconder a condição das seleções sem apagar, edite e altere o Status para Inativo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Permissão necessária"
        description="Quem pode usar esta ação."
        icon={<ShieldCheck size={18} />}
        tone="danger"
      >
        <HelpItem term="Excluir">
          A ação só aparece para usuários com permissão de <strong>Excluir</strong> em condições de pagamento.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
