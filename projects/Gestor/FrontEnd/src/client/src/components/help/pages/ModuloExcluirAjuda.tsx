import { AlertTriangle, Boxes, ShieldCheck } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ModuloExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Excluir módulo"
        description="Remove o módulo selecionado do sistema."
        icon={<Boxes size={18} />}
        tone="danger"
      >
        <p>
          Ao excluir, o módulo deixa de existir. Empresas que usavam esse módulo podem perder o acesso às telas
          que ele agrupava. Esta ação é definitiva.
        </p>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Antes de excluir, confira em <strong>Empresas</strong> se o módulo não está vinculado a nenhuma delas.
          Para apenas tirar de uma empresa, desvincule em vez de excluir.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Antes de confirmar"
        description="Confira o que será removido."
        icon={<ShieldCheck size={18} />}
        tone="neutral"
      >
        <HelpItem term="Cancelar">
          Fecha sem excluir.
        </HelpItem>
        <HelpItem term="Excluir">
          Remove o módulo imediatamente.
        </HelpItem>
        <HelpItem term="Alternativa">
          Para esconder o módulo de uma empresa sem excluí-lo, use o vínculo de módulos em Empresas.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
