import { Building2, CheckSquare, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EmpresaModuloGerenciarAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Define quais módulos uma empresa pode usar."
        icon={<Building2 size={18} />}
      >
        <p>
          Escolha a <strong>Empresa</strong> e marque os <strong>Módulos</strong> que devem ficar disponíveis
          para ela. Ao salvar, o conjunto da empresa é substituído pelo que está marcado.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Empresa é obrigatória; os módulos são uma lista de caixas."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Empresa *">
          Empresa que receberá os módulos. O seletor abre uma busca com as empresas cadastradas.
        </HelpItem>
        <HelpItem term="Modulos *">
          Marque cada módulo que a empresa pode usar. Clique de novo para desmarcar.
        </HelpItem>
        <HelpItem term="Salvar">
          Envia o conjunto marcado, fecha o popup e recarrega a lista.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem alterar os vínculos da empresa.
        </HelpItem>
        <HelpNote>
          <CheckSquare size={14} className="mr-1 inline" />
          <Save size={14} className="mx-1 inline" />
          O salvamento <strong>substitui</strong> os módulos da empresa. Módulos desmarcados são removidos
          dela.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Depois de salvar"
        description="Como o vínculo chega ao usuário."
        icon={<Building2 size={18} />}
        tone="neutral"
      >
        <HelpItem term="Menu da empresa">
          Os módulos liberados aparecem para os usuários da empresa, respeitando ainda as permissões de cada
          um.
        </HelpItem>
        <HelpItem term="Usuários">
          Cadastre e libere os usuários em <strong>Usuários</strong> e ajuste as ações em{' '}
          <strong>Permissões</strong>.
        </HelpItem>
        <HelpNote>
          Se nenhum módulo for marcado ao salvar, a empresa fica sem menu. Confira a seleção antes de
          confirmar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
