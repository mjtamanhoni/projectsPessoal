import { AlertTriangle, Info, ShieldCheck, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function SettingsLimparAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que esta confirmação faz"
        description="É o último aviso antes de limpar os dados de uma empresa."
        icon={<Trash2 size={18} />}
        tone="danger"
      >
        <p>
          Ao confirmar, o sistema remove <strong>permanentemente</strong> todos os registros vinculados à empresa
          escolhida na aba Limpeza. O cadastro da empresa é mantido; o restante dos dados dela é apagado.
        </p>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Esta operação não tem desfazer. Confirme se a empresa selecionada é realmente a correta antes de
          prosseguir.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Antes de confirmar"
        description="Checagens rápidas para evitar perda de dados."
        icon={<ShieldCheck size={18} />}
        tone="neutral"
      >
        <HelpItem term="Empresa selecionada">
          Volte à aba Limpeza e confira o nome da empresa no seletor. A confirmação usa a empresa que estava
          escolhida.
        </HelpItem>
        <HelpItem term="Backup">
          Se possível, faça backup do banco antes de limpar. A limpeza é definitiva.
        </HelpItem>
        <HelpItem term="Quem pode executar">
          Apenas superadmin vê e usa esta aba.
        </HelpItem>
        <HelpItem term="Botões">
          <strong>Cancelar</strong> fecha sem apagar nada. <strong>Sim, limpar dados</strong> executa a limpeza
          imediatamente.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Se a intenção era apenas bloquear o acesso, prefira inativar a empresa em <strong>Empresas</strong> em
          vez de limpar os dados.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
