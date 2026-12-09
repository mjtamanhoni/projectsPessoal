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

export function UsuarioVinculoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="É a confirmação de remoção de um vínculo entre um usuário e um formulário."
        icon={<Trash2 size={18} />}
      >
        <p>
          O popup abre pelo ícone de lixeira na lista de vínculos do painel “Formulários Vinculados”. Ele
          remove apenas aquele vínculo, sem apagar o usuário nem o formulário.
        </p>
      </HelpSection>

      <HelpSection
        title="O que acontece ao confirmar"
        description="Entenda o efeito da remoção."
        icon={<Info size={18} />}
        tone="neutral"
      >
        <HelpItem term="Acesso ao formulário">
          Ao confirmar, o formulário deixa de aparecer para o usuário. Ele não perde outras permissões nem
          outros formulários vinculados.
        </HelpItem>
        <HelpItem term="Cadastros preservados">
          O usuário e o formulário continuam existindo. Só o vínculo entre os dois é apagado.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem remover o vínculo.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Se a pessoa ainda precisar da tela temporariamente, reative o vínculo depois. Não há botão de
          desfazer.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Permissão necessária"
        description="Quem pode usar esta ação."
        icon={<ShieldCheck size={18} />}
        tone="danger"
      >
        <HelpItem term="Excluir">
          A ação só aparece para usuários com permissão de <strong>Excluir</strong> em vínculos de formulário.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
