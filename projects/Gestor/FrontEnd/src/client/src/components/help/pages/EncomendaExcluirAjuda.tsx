import { AlertTriangle, Info, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EncomendaExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Confirmação de exclusão de uma encomenda."
        icon={<Trash2 size={18} />}
      >
        <p>
          Abre pela ação <strong>Excluir</strong> do menu da linha. A encomenda só é removida depois
          da confirmação.
        </p>
      </HelpSection>

      <HelpSection
        title="Quando a ação aparece"
        description="Limite por situação."
        icon={<Info size={18} />}
        tone="neutral"
      >
        <HelpItem term="Aguardando e Em produção">
          São as únicas situações em que Editar e Excluir aparecem no menu da linha.
        </HelpItem>
        <HelpItem term="Finalizado em diante">
          A partir de Finalizado a encomenda não pode mais ser editada nem excluída por esta tela.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="O que acontece ao confirmar"
        description="Efeito da exclusão."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="Excluir">
          Remove a encomenda e não pode ser desfeito.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem excluir; a encomenda permanece como estava.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          A exclusão não tem desfazer. Confirme apenas quando tiver certeza.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
