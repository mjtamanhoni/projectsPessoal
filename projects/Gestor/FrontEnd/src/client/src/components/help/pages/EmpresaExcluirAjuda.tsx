import { AlertTriangle, Building2, ShieldCheck } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EmpresaExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Excluir empresa"
        description="Remove a empresa selecionada do sistema."
        icon={<Building2 size={18} />}
        tone="danger"
      >
        <p>
          A empresa deixa de existir. Usuários, vínculos e dados ligados a ela podem ficar inacessíveis. Esta
          ação é definitiva.
        </p>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Na dúvida, use <strong>Inativar</strong> em vez de excluir. Inativar bloqueia o acesso sem apagar os
          dados.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Antes de confirmar"
        description="Checagens rápidas."
        icon={<ShieldCheck size={18} />}
        tone="neutral"
      >
        <HelpItem term="Empresa correta">
          Confira a razão social na confirmação e na lista antes de excluir.
        </HelpItem>
        <HelpItem term="Empresa principal (código 1)">
          Evite excluir a empresa principal. A inativação dela nem é oferecida pela tela.
        </HelpItem>
        <HelpItem term="Dados">
          Se precisar guardar informações, exporte os relatórios antes de excluir.
        </HelpItem>
        <HelpItem term="Botões">
          <strong>Cancelar</strong> fecha sem excluir; <strong>Excluir</strong> remove imediatamente.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
