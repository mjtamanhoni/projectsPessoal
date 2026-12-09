import {
  AlertTriangle,
  Info,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function UsuarioExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="É a confirmação de exclusão de um usuário do sistema."
        icon={<Trash2 size={18} />}
      >
        <p>
          O popup abre pela ação <strong>Excluir</strong> do menu da linha e existe para evitar exclusões
          acidentais. O usuário só é removido depois que você confirma.
        </p>
      </HelpSection>

      <HelpSection
        title="O que acontece ao confirmar"
        description="Entenda o efeito da exclusão."
        icon={<Info size={18} />}
        tone="neutral"
      >
        <HelpItem term="Acesso removido">
          Ao confirmar, o cadastro do usuário é excluído e ele perde o acesso ao sistema.
        </HelpItem>
        <HelpItem term="Registros criados">
          Registros que já foram feitos pelo usuário (ponto, vendas, mensagens) permanecem no histórico da
          empresa, conforme as regras do sistema.
        </HelpItem>
        <HelpItem term="Empresa">
          Para o superadmin, a exclusão respeita a empresa do usuário selecionado.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem excluir. O usuário permanece ativo como estava.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Esta ação não tem desfazer. Confirme se o usuário selecionado é realmente o que deve ser removido.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Permissão necessária"
        description="Quem pode usar esta ação."
        icon={<ShieldCheck size={18} />}
        tone="danger"
      >
        <HelpItem term="Excluir">
          A ação só aparece para usuários com permissão de <strong>Excluir</strong> em usuários. Sem essa
          permissão, o menu da linha não mostra a opção.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
