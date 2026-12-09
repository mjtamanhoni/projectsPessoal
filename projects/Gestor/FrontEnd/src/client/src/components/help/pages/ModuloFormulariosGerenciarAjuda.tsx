import { CheckSquare, Link2, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ModuloFormulariosGerenciarAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Define quais formulários pertencem a um módulo."
        icon={<Link2 size={18} />}
      >
        <p>
          Escolha o <strong>Módulo</strong> e marque os <strong>Formulários</strong> que fazem parte dele. Ao
          salvar, o conjunto do módulo é substituído pelo que está marcado.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Módulo é obrigatório; os formulários são uma lista de caixas."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Módulo *">
          Módulo que receberá os formulários. Ao escolher, o popup passa a representar esse módulo.
        </HelpItem>
        <HelpItem term="Formulários *">
          Marque cada tela que deve pertencer ao módulo. Clique de novo para desmarcar.
        </HelpItem>
        <HelpItem term="Salvar">
          Envia o conjunto marcado e recarrega a lista.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem alterar o módulo.
        </HelpItem>
        <HelpNote>
          <CheckSquare size={14} className="mr-1 inline" />
          O salvamento <strong>substitui</strong> os vínculos do módulo. Formulários desmarcados são removidos
          dele.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Efeito nos usuários"
        description="Como isso chega ao menu."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Menu da empresa">
          Os formulários do módulo aparecem para as empresas que têm esse módulo vinculado.
        </HelpItem>
        <HelpItem term="Permissões">
          As ações de cada usuário continuam sendo definidas em <strong>Permissões</strong>.
        </HelpItem>
        <HelpNote>
          Para o mesmo resultado em outra tela, use o painel expandido de <strong>Módulos</strong>.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
