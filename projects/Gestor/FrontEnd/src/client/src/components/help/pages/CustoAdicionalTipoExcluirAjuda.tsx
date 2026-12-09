import { AlertTriangle, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function CustoAdicionalTipoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta confirmação"
        description="Confirma a exclusão de um tipo de custo adicional."
        icon={<Trash2 size={18} />}
        tone="neutral"
      >
        <p>
          Abre pela ação de excluir na linha do tipo de custo. O diálogo avisa que a ação não pode ser
          desfeita.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões e efeito"
        description="Como confirmar ou desistir."
        icon={<AlertTriangle size={18} />}
      >
        <HelpItem term="Excluir">
          Remove o tipo de custo e recarrega a lista. Durante o processo o botão fica em carregamento.
        </HelpItem>
        <HelpItem term="Fechar / Cancelar">
          Fecha o diálogo sem excluir nada.
        </HelpItem>
        <HelpNote>
          A exclusão é definitiva. Em caso de erro, uma mensagem é exibida e o tipo permanece na lista.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
