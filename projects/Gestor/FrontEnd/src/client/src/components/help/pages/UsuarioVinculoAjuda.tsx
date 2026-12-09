import {
  AlertTriangle,
  ListChecks,
  Link2,
  Save,
  ShieldCheck,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function UsuarioVinculoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Vincula um formulário a um usuário. O vínculo é o que libera o formulário para aparecer no acesso daquela pessoa."
        icon={<Link2 size={18} />}
      >
        <p>
          O popup abre pelo botão <strong>Vincular</strong> no painel “Formulários Vinculados”, que aparece ao
          expandir a linha do usuário.
        </p>
        <HelpNote>
          Vincular o formulário dá acesso à tela. As permissões de incluir, editar e excluir dentro da tela
          são definidas à parte, na tela de permissões de formulário.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Campos do formulário"
        description="O que cada campo pede."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Usuario *">
          O usuário que receberá o formulário. Normalmente já vem preenchido com o usuário cuja linha foi
          expandida.
        </HelpItem>
        <HelpItem term="Formulario *">
          O formulário a ser liberado. A lista traz os formulários disponíveis no sistema.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou cancelar o vínculo."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava o vínculo. O painel da linha é recarregado e a mensagem de sucesso aparece.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem criar o vínculo.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Fecha como Cancelar. O botão de ajuda (?) no cabeçalho abre esta explicação.
        </HelpItem>
        <HelpItem term="Validações">
          Usuário e formulário são obrigatórios. Sem os dois selecionados, o sistema não salva.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Evite vincular o mesmo formulário duas vezes. Se já existir, remova o vínculo antigo antes de criar
          outro.
        </HelpNote>
        <ShieldCheck size={14} className="mr-1 inline" />
        <span className="text-sm">
          Dica: vincule apenas os formulários que a pessoa realmente usa, para manter o menu dela enxuto.
        </span>
      </HelpSection>
    </HelpContent>
  );
}
