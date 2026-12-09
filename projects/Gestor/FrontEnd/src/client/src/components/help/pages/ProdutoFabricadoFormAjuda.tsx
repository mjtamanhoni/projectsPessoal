import { ImageIcon, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ProdutoFabricadoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um produto fabricado. Campos com asterisco (*) são obrigatórios."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão Novo Produto ou pela ação Editar. No modo de edição, os campos já vêm
          preenchidos, inclusive a foto quando houver.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do produto."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Nome *">
          Nome do produto. Obrigatório, com até 200 caracteres.
        </HelpItem>
        <HelpItem term="Descrição">
          Texto livre com até 500 caracteres.
        </HelpItem>
        <HelpItem term="Rendimento">
          Quantidade produzida. Aceita apenas números e vírgula; fica vazio ou deve ser maior que zero.
        </HelpItem>
        <HelpItem term="Unidade de Medida *">
          Escolha entre kg, L, un, g ou ml.
        </HelpItem>
        <HelpItem term="Custo Unitario">
          Custo por unidade. Não pode ser negativo.
        </HelpItem>
        <HelpItem term="Margem de Lucro (%) / Valor Venda Sugerido">
          Ao alterar o custo ou a margem, o valor sugerido é recalculado. Ao alterar o valor sugerido, a
          margem é recalculada. A margem não pode ser negativa.
        </HelpItem>
        <HelpItem term="Preço">
          Preço usado nos cards de venda e encomenda. Não pode ser negativo.
        </HelpItem>
        <HelpItem term="Ativo">
          Define se o produto aparece nas listas filtradas por ativos.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Foto e botões"
        description="Imagem do produto e conclusão."
        icon={<ImageIcon size={18} />}
      >
        <HelpItem term="Foto do Produto">
          Envie pelo Computador ou cole um link e clique em Carregar. A imagem é otimizada
          automaticamente. O botão Remover tira a foto.
        </HelpItem>
        <HelpItem term="Salvar">
          Grava o produto e, se houver, envia ou remove a foto. A lista é recarregada.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar e descarta as alterações.
        </HelpItem>
        <HelpNote>
          Imagens grandes são reduzidas ao salvar; se o link for externo bloqueado, baixe o arquivo e
          envie pelo Computador.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
