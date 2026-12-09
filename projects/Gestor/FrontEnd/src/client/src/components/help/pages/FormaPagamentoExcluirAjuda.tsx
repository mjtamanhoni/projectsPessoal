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

export function FormaPagamentoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="É a confirmação de exclusão de uma forma de pagamento selecionada na tabela."
        icon={<Trash2 size={18} />}
      >
        <p>
          O popup abre pela ação <strong>Excluir</strong> do menu da linha. A forma só é removida depois que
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
          Ao confirmar, o cadastro da forma de pagamento é excluído. Esta ação não tem desfazer.
        </HelpItem>
        <HelpItem term="Associações">
          As associações com condições de pagamento ligadas a essa forma também deixam de valer.
        </HelpItem>
        <HelpItem term="Forma em uso">
          Se a forma já foi usada em pagamentos, prefira inativá-la para preservar o histórico.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem excluir. A forma permanece como estava.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Para esconder a forma das seleções sem apagar tudo, edite e altere o Status para Inativo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Permissão necessária"
        description="Quem pode usar esta ação."
        icon={<ShieldCheck size={18} />}
        tone="danger"
      >
        <HelpItem term="Excluir">
          A ação só aparece para usuários com permissão de <strong>Excluir</strong> em formas de pagamento.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
