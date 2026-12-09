import {
  Boxes,
  Calculator,
  Download,
  Factory,
  Filter,
  Info,
  ListChecks,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function RelatorioFabricacoesAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista as fabricações do período com os custos detalhados de cada uma."
        icon={<Factory size={18} />}
      >
        <p>
          A tela mostra a quantidade de fabricações encontradas, cada uma em um cartão com os custos de
          insumos, custos adicionais e o custo total e unitário.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          A tela é somente leitura. Para registrar fabricações, use a tela de produção.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem o período e as fabricações consideradas."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Data Inicio / Data Fim">
          Definem o intervalo de datas. Por padrão, vêm o primeiro e o último dia do mês atual.
        </HelpItem>
        <HelpItem term="Apenas ultima fabricacao de cada produto">
          Quando marcado, mostra somente a última fabricação de cada produto e ignora o período. As datas
          ficam desabilitadas enquanto a opção está ativa.
        </HelpItem>
        <HelpItem term="Filtrar">
          Recarrega os dados com os filtros atuais.
        </HelpItem>
        <HelpItem term="Limpar">
          Volta ao período do mês atual e desmarca a opção de última fabricação.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Cartões e expansão"
        description="Como navegar pela lista."
        icon={<Boxes size={18} />}
      >
        <HelpItem term="Cabeçalho do cartão">
          Mostra o nome do produto, a data da fabricação, o estoque atual, a quantidade produzida, o custo
          total e o custo unitário.
        </HelpItem>
        <HelpItem term="Expandir">
          Clique no cartão para abrir ou fechar os detalhes. A seta indica se o cartão está aberto.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Custos detalhados"
        description="Valores exibidos ao expandir."
        icon={<Calculator size={18} />}
        tone="neutral"
      >
        <HelpItem term="Estoque Atual">
          Quantidade disponível do produto após a fabricação, com quatro casas decimais.
        </HelpItem>
        <HelpItem term="Custo Insumos">
          Soma dos custos dos insumos usados na fabricação.
        </HelpItem>
        <HelpItem term="Custo Adicional">
          Soma dos custos adicionais lançados na fabricação.
        </HelpItem>
        <HelpItem term="Custo Total">
          Custo dos insumos somado ao custo adicional.
        </HelpItem>
        <HelpItem term="Custo Unitario">
          Custo total dividido pela quantidade produzida.
        </HelpItem>
        <HelpItem term="Tabelas">
          “Custos Insumos” lista cada insumo com o valor gasto e “Custos Adicionais” lista cada tipo de custo
          com o valor gasto. Os valores monetários usam duas casas decimais.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Exportar PDF"
        description="Gera a relação para visualizar ou baixar."
        icon={<Download size={18} />}
      >
        <HelpItem term="Exportar PDF">
          Monta o PDF com o título “Relatorio de Fabricacoes”, a data de emissão e uma página por fabricação,
          com os dados do produto, os custos e as tabelas de insumos e custos adicionais. O botão fica
          desabilitado quando não há fabricações.
        </HelpItem>
        <HelpItem term="Confirmação">
          Depois de gerar, aparece o popup <strong>Visualizar Relatório</strong> para escolher entre visualizar
          e baixar.
        </HelpItem>
        <HelpNote>
          <ListChecks size={14} className="mr-1 inline" />
          O PDF sai exatamente com a lista atual da tela. Confira os filtros e a contagem antes de exportar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
