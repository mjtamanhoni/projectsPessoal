import { ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ProdutoFabricadoIngredienteAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Adiciona ou edita um ingrediente da receita do produto fabricado."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão Adicionar na linha expandida do produto ou pela ação de editar um ingrediente.
          Ao salvar, a receita daquele produto é recarregada e o custo é recalculado.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do ingrediente. Todos são obrigatórios."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Produto Fabricado *">
          Produto ao qual o ingrediente pertence. Selecionado pelo popup de busca.
        </HelpItem>
        <HelpItem term="Insumo *">
          Insumo usado na receita. A unidade de medida aparece ao lado do nome.
        </HelpItem>
        <HelpItem term="Quantidade *">
          Quantidade do insumo. Aceita apenas números e deve ser maior que zero; exibida com seis casas
          decimais.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e efeitos"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava o ingrediente, atualiza a lista de ingredientes do produto e recalcula o custo.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar e descarta as alterações.
        </HelpItem>
        <HelpNote>
          O recálculo considera o custo médio de cada insumo e o custo adicional unitário das
          fabricações registradas.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
