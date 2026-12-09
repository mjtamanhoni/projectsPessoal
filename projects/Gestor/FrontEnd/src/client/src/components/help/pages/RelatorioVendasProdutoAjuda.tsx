import { Calculator, Download, Info, ListChecks, ShoppingCart, Table2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function RelatorioVendasProdutoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista, em modo somente leitura, as vendas de produtos fabricados."
        icon={<ShoppingCart size={18} />}
      >
        <p>
          A tela mostra a quantidade de vendas e uma tabela com data, produto, cliente, quantidade e valores.
          Não há busca, filtro nem edição aqui.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Para registrar ou alterar vendas, use a tela de vendas de produtos.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Tabela e contagem"
        description="O que aparece acima e nas colunas."
        icon={<Table2 size={18} />}
        tone="neutral"
      >
        <HelpItem term="Contagem">
          O texto “N venda(s) encontrada(s)” mostra o total de vendas, seguido do Total exibido no rodapé.
        </HelpItem>
        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Coluna</th>
              <th scope="col">O que significa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>ID</td>
              <td>Identificador da venda.</td>
            </tr>
            <tr>
              <td>Data Venda</td>
              <td>Data da venda.</td>
            </tr>
            <tr>
              <td>Produto</td>
              <td>Nome do produto vendido.</td>
            </tr>
            <tr>
              <td>Cliente</td>
              <td>Nome do cliente da venda.</td>
            </tr>
            <tr>
              <td>Quantidade</td>
              <td>Quantidade vendida, com quatro casas decimais.</td>
            </tr>
            <tr>
              <td>Vr. Unitario</td>
              <td>Valor unitário da venda, em reais.</td>
            </tr>
            <tr>
              <td>Valor Total</td>
              <td>Valor total da venda, em reais.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Total Geral"
        description="Soma das vendas listadas."
        icon={<Calculator size={18} />}
      >
        <HelpItem term="Total Geral">
          É a soma dos valores totais de todas as vendas da tabela, exibida no rodapé. Os valores monetários
          usam duas casas decimais.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Exportar PDF"
        description="Gera a relação para visualizar ou baixar."
        icon={<Download size={18} />}
        tone="neutral"
      >
        <HelpItem term="Exportar PDF">
          Monta o PDF com o título “Relatorio de Vendas de Produtos”, a data de emissão, as colunas da tabela e
          a linha de Total Geral. O botão fica desabilitado quando não há vendas.
        </HelpItem>
        <HelpItem term="Confirmação">
          Depois de gerar, aparece o popup <strong>Visualizar Relatório</strong> para escolher entre visualizar
          e baixar.
        </HelpItem>
        <HelpNote>
          <ListChecks size={14} className="mr-1 inline" />
          O PDF sai exatamente com a lista atual da tela. Confira a contagem antes de exportar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
