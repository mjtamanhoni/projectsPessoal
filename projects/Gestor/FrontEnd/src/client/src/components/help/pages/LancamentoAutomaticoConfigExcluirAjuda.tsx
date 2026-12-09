import { AlertTriangle, ShieldCheck, Trash2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function LancamentoAutomaticoConfigExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Excluir configuração"
        description="Remove a regra de lançamento automático selecionada."
        icon={<Trash2 size={18} />}
        tone="danger"
      >
        <p>
          A configuração deixa de ser usada para gerar novos lançamentos financeiros. Os lançamentos já gerados
          anteriormente <strong>não</strong> são apagados.
        </p>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Esta ação não tem desfazer. Se a intenção é apenas parar de usar a regra por um tempo, prefira editar e
          desmarcar <strong>Ativo</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Antes de confirmar"
        description="Confira se é a regra certa."
        icon={<ShieldCheck size={18} />}
        tone="neutral"
      >
        <HelpItem term="Cancelar">
          Fecha a confirmação sem excluir.
        </HelpItem>
        <HelpItem term="Excluir">
          Remove a configuração imediatamente.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
