import { AlertTriangle, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function CategoriaExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Pede a confirmação para excluir uma categoria."
        icon={<Trash2 size={18} />}
      >
        <p>
          Abre pela ação <strong>Excluir</strong> no menu da linha. A categoria pertence à aba que estava
          aberta (Pagar ou Receber).
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como confirmar ou desistir."
        icon={<Trash2 size={18} />}
        tone="neutral"
      >
        <HelpItem term="Excluir">
          Confirma a exclusão da categoria. A lista é atualizada.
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
        <HelpItem term="Sem desfazer">
          Depois de confirmar, a categoria é removida definitivamente.
        </HelpItem>
        <HelpItem term="Categoria em uso">
          Se já existir conta vinculada, prefira <strong>Editar</strong> e desmarcar <strong>Ativo</strong>{' '}
          em vez de excluir.
        </HelpItem>
        <HelpNote>
          Desativar mantém o histórico nos lançamentos antigos; excluir remove o cadastro.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
