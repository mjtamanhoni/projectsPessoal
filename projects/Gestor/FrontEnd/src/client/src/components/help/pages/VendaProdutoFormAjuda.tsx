import { Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function VendaProdutoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita uma venda de produtos. Campos com asterisco (*) são obrigatórios."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Nova Venda</strong> ou pela ação <strong>Editar</strong>. No modo de
          edição, os dados e os itens já vêm preenchidos.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos e itens"
        description="Dados da venda e seus produtos."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Cliente *">
          Cliente da venda, escolhido na seleção de clientes.
        </HelpItem>
        <HelpItem term="Data da Venda *">
          Data da venda. No cadastro novo vem com a data atual.
        </HelpItem>
        <HelpItem term="Venda já foi recebida?">
          Marca se a venda já está recebida. No cadastro novo vem marcado.
        </HelpItem>
        <HelpItem term="Observação">
          Texto livre sobre a venda.
        </HelpItem>
        <HelpItem term="Selecionar Produtos">
          Abre a seleção de produtos. Para adicionar ou alterar quantidades, reabra a seleção.
        </HelpItem>
        <HelpItem term="Personalizar / Remover">
          Ajustam um item (marcando-o como Personalizado) ou o removem da venda.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e efeitos"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar Venda">
          Grava a venda com a soma dos itens. Fica desabilitado enquanto não houver itens.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O valor total é calculado pela soma dos valores dos itens; não há campo de valor digitado.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
