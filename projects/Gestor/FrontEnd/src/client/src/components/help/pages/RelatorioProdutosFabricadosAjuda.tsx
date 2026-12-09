import { Boxes, Download, Info, Layers, ListChecks, Package } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function RelatorioProdutosFabricadosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista, em modo somente leitura, os produtos fabricados com ingredientes e estoque."
        icon={<Package size={18} />}
      >
        <p>
          A tela mostra a quantidade de produtos fabricados, cada produto em um cartão com seus custos,
          vendas e ingredientes. Não há busca, filtro nem edição aqui.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Para incluir ou alterar produtos fabricados, use a tela <strong>Produtos Fabricados</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Cartões e expansão"
        description="Como navegar pela lista."
        icon={<Layers size={18} />}
        tone="neutral"
      >
        <HelpItem term="Contagem">
          O texto “N produto(s) encontrado(s)” mostra o total da listagem.
        </HelpItem>
        <HelpItem term="Cabeçalho do cartão">
          Mostra o nome e o ID do produto, além do estoque atual e do custo unitário.
        </HelpItem>
        <HelpItem term="Expandir">
          Clique no cartão para abrir ou fechar os detalhes. A seta indica se o cartão está aberto.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Dados do produto"
        description="Informações exibidas ao expandir."
        icon={<Boxes size={18} />}
      >
        <HelpItem term="Unidade">
          Unidade de medida do produto fabricado.
        </HelpItem>
        <HelpItem term="Vlr. Venda Sugerido">
          Valor de venda sugerido do produto, em reais.
        </HelpItem>
        <HelpItem term="Ultima Venda">
          Data da última venda. Sem registro, aparece “-”.
        </HelpItem>
        <HelpItem term="Preco Ult. Venda">
          Preço praticado na última venda, em reais.
        </HelpItem>
        <HelpItem term="Estoque e custo">
          O estoque atual é exibido com quatro casas decimais e o custo unitário com duas casas.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ingredientes"
        description="Composição do produto, quando houver."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <p>
          Quando o produto tem ingredientes, aparece a tabela abaixo dos dados gerais.
        </p>
        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Coluna</th>
              <th scope="col">O que significa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Insumo</td>
              <td>Nome do insumo usado no produto.</td>
            </tr>
            <tr>
              <td>Un</td>
              <td>Unidade de medida do insumo.</td>
            </tr>
            <tr>
              <td>Quantidade</td>
              <td>Quantidade do insumo, com quatro casas decimais.</td>
            </tr>
            <tr>
              <td>Custo Medio</td>
              <td>Custo médio do insumo, em reais.</td>
            </tr>
            <tr>
              <td>Valor Gasto</td>
              <td>Valor gasto com o insumo no produto, em reais.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Exportar PDF"
        description="Gera a relação para visualizar ou baixar."
        icon={<Download size={18} />}
      >
        <HelpItem term="Exportar PDF">
          Monta o PDF com o título “Relatorio de Produtos Fabricados”, a data de emissão e, para cada produto,
          seus dados e a tabela de ingredientes. O botão fica desabilitado quando não há produtos.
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
