import { ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ReceitaIngredienteFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um ingrediente de receita. Todos os campos são obrigatórios."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão Novo Ingrediente ou pela ação Editar. No modo de edição, os campos já vêm
          preenchidos com os valores do ingrediente.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do ingrediente."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Produto Fabricado *">
          Produto ao qual o ingrediente pertence, escolhido no seletor de busca.
        </HelpItem>
        <HelpItem term="Insumo *">
          Insumo usado na receita. A unidade de medida do insumo aparece ao lado do nome.
        </HelpItem>
        <HelpItem term="Quantidade *">
          Quantidade do insumo. Aceita apenas números, deve ser maior que zero e é exibida com seis
          casas decimais.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e efeitos"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava o ingrediente e recarrega a lista.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar e descarta as alterações.
        </HelpItem>
        <HelpNote>
          A lista de produtos e de insumos é carregada ao abrir o popup para preencher os seletores.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
