import { CheckSquare, ListChecks, Save, Square } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ModuloVincularFormulariosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Escolhe quais formulários fazem parte do módulo."
        icon={<CheckSquare size={18} />}
      >
        <p>
          A lista mostra todos os formulários cadastrados. Marque os que devem aparecer quando o módulo for
          liberado para uma empresa e clique em <strong>Salvar</strong>.
        </p>
        <HelpNote>
          O salvamento substitui o conjunto atual do módulo. Desmarcar um formulário que já estava vinculado
          remove o vínculo dele com este módulo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Como usar"
        description="Passo a passo."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Marcar">
          Clique na caixa ou no nome do formulário para marcar. Clique de novo para desmarcar.
        </HelpItem>
        <HelpItem term="Lista vazia">
          Se não houver formulários cadastrados, cadastre em <strong>Formulários</strong> antes.
        </HelpItem>
        <HelpItem term="Salvar">
          Grava o conjunto marcado e fecha o popup.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem alterar os vínculos do módulo.
        </HelpItem>
        <HelpNote>
          <Square size={14} className="mr-1 inline" />
          <Save size={14} className="mx-1 inline" />
          Os formulários marcados valem para todas as empresas que usam este módulo.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
