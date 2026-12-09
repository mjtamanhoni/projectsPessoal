import { AlertTriangle, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function FabricacaoCustoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este diálogo"
        description="Confirma a exclusão de um custo adicional."
        icon={<Trash2 size={18} />}
        tone="danger"
      >
        <p>
          Abre pela ação de excluir na linha de um custo adicional, dentro da fabricação expandida.
          Mostra o aviso de que a exclusão não pode ser desfeita.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões e efeitos"
        description="Como confirmar ou desistir."
        icon={<AlertTriangle size={18} />}
      >
        <HelpItem term="Excluir">
          Remove o custo adicional. Enquanto a operação acontece, o botão fica em carregamento.
        </HelpItem>
        <HelpItem term="Fechar / Cancelar">
          Fecha o diálogo sem excluir nada.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Após excluir, os custos da fabricação são recarregados e a lista de fabricações é atualizada.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
