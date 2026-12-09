import { Boxes, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ModuloFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um módulo do sistema."
        icon={<Boxes size={18} />}
      >
        <p>
          O título mostra <strong>Novo Módulo</strong> ou <strong>Editar Módulo</strong>. Depois de salvar, o
          módulo pode receber formulários e ser vinculado às empresas.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Nome é obrigatório; Descrição é opcional."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Nome *">
          Nome do módulo exibido no menu. Use um nome curto e claro.
        </HelpItem>
        <HelpItem term="Descrição">
          Texto livre para explicar o que o módulo reúne.
        </HelpItem>
        <HelpNote>
          O código do módulo é gerado pelo sistema e não aparece neste formulário.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Depois de salvar"
        description="Próximos passos recomendados."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="1. Vincule formulários">
          Expanda a linha do módulo e use <strong>Adicionar</strong> para marcar os formulários que fazem parte
          dele.
        </HelpItem>
        <HelpItem term="2. Vincule à empresa">
          Em <strong>Empresas</strong>, use <strong>Vincular Módulos</strong> para liberar o módulo à empresa.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem salvar.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
