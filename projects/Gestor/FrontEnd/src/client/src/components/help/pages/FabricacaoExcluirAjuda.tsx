import { AlertTriangle, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function FabricacaoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este diálogo"
        description="Confirma a exclusão de uma fabricação."
        icon={<Trash2 size={18} />}
        tone="danger"
      >
        <p>
          Abre pela ação <strong>Excluir</strong> na linha da fabricação. Mostra o aviso de que a
          exclusão não pode ser desfeita.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões e efeitos"
        description="Como confirmar ou desistir."
        icon={<AlertTriangle size={18} />}
      >
        <HelpItem term="Excluir">
          Remove a fabricação. Enquanto a operação acontece, o botão fica em carregamento.
        </HelpItem>
        <HelpItem term="Fechar / Cancelar">
          Fecha o diálogo sem excluir nada.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Após excluir, a lista é recarregada e uma mensagem de sucesso é exibida.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
