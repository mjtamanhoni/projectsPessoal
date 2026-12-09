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

export function MarcaExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="É a confirmação de exclusão de uma marca selecionada na tabela."
        icon={<Trash2 size={18} />}
      >
        <p>
          O popup abre pela ação <strong>Excluir</strong> do menu da linha. A marca só é removida depois que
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
          Ao confirmar, o cadastro da marca é excluído. Esta ação não tem desfazer.
        </HelpItem>
        <HelpItem term="Marca em uso">
          Se a marca estiver vinculada a produtos ou insumos, prefira inativá-la. Excluir pode quebrar
          referências.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem excluir. A marca permanece como estava.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Para simplesmente tirar a marca das listas, desmarque “Ativo” na edição em vez de excluir.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Permissão necessária"
        description="Quem pode usar esta ação."
        icon={<ShieldCheck size={18} />}
        tone="danger"
      >
        <HelpItem term="Excluir">
          A ação só aparece para usuários com permissão de <strong>Excluir</strong> em marcas.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
