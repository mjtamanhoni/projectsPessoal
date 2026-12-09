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

export function FornecedorExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="É a confirmação de exclusão de um fornecedor selecionado na tabela."
        icon={<Trash2 size={18} />}
      >
        <p>
          O popup abre pela ação <strong>Excluir</strong> do menu da linha. Ele existe para evitar exclusões
          acidentais: o fornecedor só é removido depois que você confirma.
        </p>
      </HelpSection>

      <HelpSection
        title="O que acontece ao confirmar"
        description="Entenda o efeito da exclusão."
        icon={<Info size={18} />}
        tone="neutral"
      >
        <HelpItem term="Remoção definitiva">
          Ao confirmar, o cadastro do fornecedor é excluído. Esta ação não tem botão de desfazer.
        </HelpItem>
        <HelpItem term="Histórico">
          Fornecedores com compras de insumo ou contas a pagar vinculadas não devem ser excluídos, para não
          quebrar o histórico.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem excluir. O fornecedor permanece como estava.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Se o fornecedor tem movimentação, deixe o cadastro como está e simplesmente pare de usá-lo em novas
          compras.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Permissão necessária"
        description="Quem pode usar esta ação."
        icon={<ShieldCheck size={18} />}
        tone="danger"
      >
        <HelpItem term="Excluir">
          A ação só aparece para usuários com permissão de <strong>Excluir</strong> em fornecedores. Sem essa
          permissão, o menu da linha não mostra a opção.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
