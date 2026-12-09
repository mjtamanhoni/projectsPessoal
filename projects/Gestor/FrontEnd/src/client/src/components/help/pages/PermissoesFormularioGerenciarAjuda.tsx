import { CheckCircle2, Lock, Save, ShieldCheck } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function PermissoesFormularioGerenciarAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Marca as ações permitidas para um usuário em um formulário específico."
        icon={<ShieldCheck size={18} />}
      >
        <p>
          O título mostra <strong>Permissões: usuário → formulário</strong>. Marque as ações que o usuário pode
          executar nesse formulário e clique em <strong>Salvar Permissões</strong>.
        </p>
        <HelpNote>
          As permissões valem somente para esta dupla usuário + formulário. Outros vínculos precisam ser
          configurados separadamente.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Opções de permissão"
        description="Cada caixa marcada libera uma ação."
        icon={<CheckCircle2 size={18} />}
      >
        <HelpItem term="Visualizar">
          Abrir e consultar a tela.
        </HelpItem>
        <HelpItem term="Incluir">
          Criar novos registros.
        </HelpItem>
        <HelpItem term="Editar">
          Alterar registros existentes.
        </HelpItem>
        <HelpItem term="Excluir">
          Remover registros.
        </HelpItem>
        <HelpItem term="Baixar">
          Baixar títulos (quando a tela tiver essa ação).
        </HelpItem>
        <HelpItem term="Estornar">
          Desfazer uma baixa.
        </HelpItem>
        <HelpItem term="Exportar">
          Exportar dados e relatórios.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Como funciona o salvamento"
        description="O que acontece ao salvar ou cancelar."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar Permissões">
          Envia a lista marcada para o vínculo e volta para a lista da tela.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem alterar as permissões atuais.
        </HelpItem>
        <HelpItem term="Marcar tudo">
          Não há botão de marcar tudo. Marque as ações uma a uma conforme a necessidade.
        </HelpItem>
        <HelpNote>
          <Lock size={14} className="mr-1 inline" />
          Ações desmarcadas ficam bloqueadas. Se o usuário precisa apenas abrir a tela, marque pelo menos{' '}
          <strong>Visualizar</strong>.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
