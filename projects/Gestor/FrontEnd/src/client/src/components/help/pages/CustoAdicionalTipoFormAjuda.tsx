import { ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function CustoAdicionalTipoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um tipo de custo adicional. O nome é obrigatório."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão Novo Tipo ou pela ação Editar. No modo de edição, os campos já vêm
          preenchidos com os valores do tipo.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do tipo de custo."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Nome *">
          Nome do tipo de custo. Obrigatório, com até 200 caracteres.
        </HelpItem>
        <HelpItem term="Ativo">
          Define se o tipo aparece nas listas filtradas por ativos. Vem marcado por padrão.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e efeitos"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava o tipo de custo e recarrega a lista.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar e descarta as alterações.
        </HelpItem>
        <HelpNote>
          Os tipos cadastrados aqui ficam disponíveis para uso nos adicionais dos produtos e nos custos
          das fabricações.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
