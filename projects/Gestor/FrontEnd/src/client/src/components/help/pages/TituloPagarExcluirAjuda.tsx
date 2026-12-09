import { AlertTriangle, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function TituloPagarExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Pede a confirmação para excluir um título a pagar."
        icon={<Trash2 size={18} />}
      >
        <p>
          Abre pela ação <strong>Excluir</strong> no menu da linha. A exclusão remove o título e também os
          pagamentos vinculados a ele.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como confirmar ou desistir."
        icon={<Trash2 size={18} />}
        tone="neutral"
      >
        <HelpItem term="Excluir">
          Confirma a exclusão do título e de seus pagamentos. A lista é recarregada.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem excluir. O mesmo vale para o X ou clicar fora.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Atenção"
        description="A exclusão não pode ser desfeita."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="Pagamentos vinculados">
          Todos os pagamentos do título também são apagados. Se você quer remover só um pagamento, use a
          expansão da linha.
        </HelpItem>
        <HelpItem term="Sem desfazer">
          Depois de confirmar, o título e o histórico de pagamentos são removidos definitivamente.
        </HelpItem>
        <HelpNote>
          Na dúvida, não exclua: para encerrar um título sem pagamento, avalie cancelar o título pela edição.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
