import { Link2, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function UsuarioFormularioFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um vínculo de usuário com formulário."
        icon={<Link2 size={18} />}
      >
        <p>
          O título mostra <strong>Novo Vínculo</strong> ou <strong>Editar Vínculo</strong>. Salvar cria a regra
          de acesso que libera a tela escolhida para o usuário escolhido.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Os dois campos são obrigatórios."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Usuário *">
          Pessoa que receberá acesso. Use o seletor para buscar pelo nome.
        </HelpItem>
        <HelpItem term="Formulário *">
          Tela que será liberada. Use o seletor para buscar pelo nome.
        </HelpItem>
        <HelpNote>
          Depois de salvar, abra a tela <strong>Permissões</strong> para marcar o que esse usuário pode fazer no
          formulário (visualizar, incluir, editar, excluir etc.).
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Salvar ou cancelar"
        description="O que cada botão faz."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava o vínculo e volta para a lista.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem criar ou alterar o vínculo.
        </HelpItem>
        <HelpItem term="Editar">
          Na edição, altere usuário ou formulário e salve. Evite criar duplicados do mesmo par.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
