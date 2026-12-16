import { ImageIcon, Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';
import { ProdutoVendaRotinaAjuda } from './ProdutoVendaRotinaAjuda';

export function ProdutoVendaFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um produto de venda. Campos com asterisco (*) são obrigatórios."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Novo Produto</strong> ou pela ação <strong>Editar</strong>. No modo
          de edição, os campos já vêm preenchidos.
        </p>
      </HelpSection>

      <ProdutoVendaRotinaAjuda contexto="original" />

      <HelpSection
        title="Campos"
        description="Dados do produto."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Nome *">
          Nome do produto de venda. Aparece nas listas.
        </HelpItem>
        <HelpItem term="Descrição">
          Texto livre. Máximo de 500 caracteres.
        </HelpItem>
        <HelpItem term="Preço (R$) *">
          Valor do produto em reais. Deve ser maior ou igual a zero.
        </HelpItem>
        <HelpItem term="Marca">
          Opcional. Escolha uma marca cadastrada. Sem escolha, o produto fica sem marca.
        </HelpItem>
        <HelpItem term="Produto Fabricado de Origem">
          Opcional. Define o produto fabricado do qual este produto deriva; sem escolha, fica
          independente.
        </HelpItem>
        <HelpItem term="Classificação do Produto">
          Opcional. Mostra apenas as classificações ativas.
        </HelpItem>
        <HelpItem term="Ativo">
          Marcado por padrão. Desmarcado, o produto fica inativo.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Foto e botões"
        description="Imagem do produto e como concluir."
        icon={<ImageIcon size={18} />}
      >
        <HelpItem term="Computador">
          Envia um arquivo de imagem JPEG, PNG ou WebP do computador.
        </HelpItem>
        <HelpItem term="Link e Carregar">
          Cole o endereço de uma imagem online e clique em Carregar para usá-la.
        </HelpItem>
        <HelpItem term="Remover">
          Tira a foto atual. A remoção é aplicada ao salvar.
        </HelpItem>
        <HelpItem term="Salvar / Cancelar">
          Salvar grava o produto e a foto; Cancelar fecha sem salvar.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          A imagem é comprimida automaticamente e imagens grandes são otimizadas ao salvar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
