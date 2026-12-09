import { Calculator, Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function CompraInsumoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita uma compra de insumos. Campos com asterisco (*) são obrigatórios."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Nova Compra</strong> ou pela ação <strong>Editar</strong>. A compra
          precisa ter ao menos um item para ser salva.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos da compra"
        description="Dados gerais."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Fornecedor">
          Seleção opcional do fornecedor.
        </HelpItem>
        <HelpItem term="Data da Compra *">
          Data da compra, já iniciada com a data atual.
        </HelpItem>
        <HelpItem term="Compra já foi paga?">
          Marca se a compra está paga. Vem marcado por padrão.
        </HelpItem>
        <HelpItem term="Observacao">
          Texto livre para anotações.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Itens da compra"
        description="Como incluir e remover itens."
        icon={<Calculator size={18} />}
      >
        <HelpItem term="Insumo / Quantidade / Valor Total">
          Escolha o insumo e informe a quantidade e o valor total do item.
        </HelpItem>
        <HelpItem term="Valor Unit.">
          Calculado automaticamente como valor total dividido pela quantidade. Não é editável.
        </HelpItem>
        <HelpItem term="Adicionar">
          Inclui o item na lista. Só funciona com insumo selecionado e quantidade e valor maiores que
          zero.
        </HelpItem>
        <HelpItem term="Remover">
          O ícone de lixeira remove o item da lista.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O valor total da compra é a soma dos valores totais dos itens adicionados.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar Compra">
          Grava a compra. Fica desabilitado enquanto não houver itens.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
