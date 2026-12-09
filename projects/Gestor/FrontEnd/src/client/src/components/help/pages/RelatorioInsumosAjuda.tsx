import { Boxes, Download, Info, ListChecks, Package, Table2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function RelatorioInsumosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista, em modo somente leitura, os insumos com a última compra e o estoque atual."
        icon={<Package size={18} />}
      >
        <p>
          A tela mostra a quantidade de insumos e uma tabela com os dados de compra, estoque e custo médio.
          Não há busca, filtro nem edição aqui.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Para incluir ou alterar insumos, use a tela <strong>Insumos</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Tabela e contagem"
        description="O que aparece acima e nas colunas."
        icon={<Table2 size={18} />}
        tone="neutral"
      >
        <HelpItem term="Contagem">
          O texto “N insumo(s) encontrado(s)” mostra o total da listagem.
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
              <td>Identificador do insumo.</td>
            </tr>
            <tr>
              <td>Nome</td>
              <td>Nome do insumo.</td>
            </tr>
            <tr>
              <td>Und</td>
              <td>Unidade de medida do insumo.</td>
            </tr>
            <tr>
              <td>Ult. Compra</td>
              <td>Data da última compra. Sem registro, aparece “-”.</td>
            </tr>
            <tr>
              <td>Qtd</td>
              <td>Quantidade da última compra, com quatro casas decimais.</td>
            </tr>
            <tr>
              <td>Vr. Unit.</td>
              <td>Valor unitário da última compra. Sem valor, aparece “-”.</td>
            </tr>
            <tr>
              <td>Estoque</td>
              <td>Estoque atual do insumo, com quatro casas decimais.</td>
            </tr>
            <tr>
              <td>Custo Medio</td>
              <td>Custo médio do insumo em reais, com duas casas decimais.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Última compra e estoque atual"
        description="Como interpretar os valores."
        icon={<Boxes size={18} />}
      >
        <HelpItem term="Última compra">
          Reflete a compra mais recente do insumo: data, quantidade e valor unitário. Quando não há compra
          registrada, a data e o valor unitário aparecem como “-”.
        </HelpItem>
        <HelpItem term="Estoque atual">
          É a quantidade disponível do insumo. Quantidades são exibidas no padrão brasileiro e com quatro
          casas decimais; valores monetários usam duas casas.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Exportar PDF"
        description="Gera a relação para visualizar ou baixar."
        icon={<Download size={18} />}
        tone="neutral"
      >
        <HelpItem term="Exportar PDF">
          Monta o PDF com o título “Relatorio de Insumos”, a data de emissão e todas as colunas da tabela.
          O botão fica desabilitado quando não há insumos.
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
