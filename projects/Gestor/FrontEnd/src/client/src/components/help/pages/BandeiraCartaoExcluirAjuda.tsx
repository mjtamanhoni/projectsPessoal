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

export function BandeiraCartaoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="É a confirmação de exclusão de uma bandeira de cartão selecionada na tabela."
        icon={<Trash2 size={18} />}
      >
        <p>
          O popup abre pela ação <strong>Excluir</strong> do menu da linha. A bandeira só é removida depois que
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
          Ao confirmar, o cadastro da bandeira é excluído. Esta ação não tem desfazer.
        </HelpItem>
        <HelpItem term="Bandeira em uso">
          Se a bandeira já foi usada em pagamentos, prefira inativá-la, para preservar o histórico.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem excluir. A bandeira permanece como estava.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Para tirar a bandeira das seleções sem apagar, edite e altere o Status para Inativo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Permissão necessária"
        description="Quem pode usar esta ação."
        icon={<ShieldCheck size={18} />}
        tone="danger"
      >
        <HelpItem term="Excluir">
          A ação só aparece para usuários com permissão de <strong>Excluir</strong> em bandeiras de cartão.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
