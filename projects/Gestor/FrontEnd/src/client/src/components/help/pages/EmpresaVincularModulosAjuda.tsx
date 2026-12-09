import { Boxes, CheckSquare, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EmpresaVincularModulosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Escolhe quais módulos a empresa pode usar."
        icon={<Boxes size={18} />}
      >
        <p>
          A lista mostra os módulos cadastrados. Marque os que devem ficar disponíveis para a empresa e clique
          em <strong>Salvar</strong>. O salvamento substitui o conjunto atual da empresa.
        </p>
        <HelpNote>
          Sem nenhum módulo vinculado, os usuários da empresa não veem menu após o login.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Como usar"
        description="Passo a passo."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Marcar">
          Clique na caixa ou no nome do módulo para marcar. Clique de novo para desmarcar.
        </HelpItem>
        <HelpItem term="Lista vazia">
          Se não houver módulos, cadastre em <strong>Módulos</strong> e vincule os formulários antes.
        </HelpItem>
        <HelpItem term="Salvar">
          Grava os módulos marcados e recarrega o painel da empresa.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem alterar os módulos da empresa.
        </HelpItem>
        <HelpNote>
          <CheckSquare size={14} className="mr-1 inline" />
          <Save size={14} className="mx-1 inline" />
          Os módulos marcados valem para todos os usuários da empresa, respeitando ainda as permissões de cada
          usuário.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
