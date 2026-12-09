import { AlertTriangle, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ProdutoFabricadoIngredienteExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta confirmação"
        description="Confirma a exclusão de um ingrediente da receita do produto."
        icon={<Trash2 size={18} />}
        tone="neutral"
      >
        <p>
          Abre pelo ícone de excluir na linha de ingrediente dentro do produto expandido. O diálogo
          avisa que a ação não pode ser desfeita.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões e efeito"
        description="Como confirmar ou desistir."
        icon={<AlertTriangle size={18} />}
      >
        <HelpItem term="Excluir">
          Remove o ingrediente, recarrega a lista de ingredientes do produto e recalcula o custo.
        </HelpItem>
        <HelpItem term="Fechar / Cancelar">
          Fecha o diálogo sem excluir nada.
        </HelpItem>
        <HelpNote>
          Após a exclusão, o custo unitário e o valor de venda sugerido do produto são recalculados.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
