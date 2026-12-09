import { BarChart3, Calendar, DollarSign, Info } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ProducaoDashboardAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Resume compras, fabricação e vendas do mês selecionado."
        icon={<BarChart3 size={18} />}
      >
        <p>
          A tela reúne cinco indicadores do mês e gráficos de evolução mensal e diária, calculados a
          partir dos lançamentos de compras, fabricação e vendas.
        </p>
      </HelpSection>

      <HelpSection
        title="Período"
        description="Define o mês e o ano consultados."
        icon={<Calendar size={18} />}
        tone="neutral"
      >
        <HelpItem term="Setas">
          Voltam ou avançam um mês. Ao passar de janeiro ou de dezembro, o ano também muda.
        </HelpItem>
        <HelpItem term="Seletor de mês">
          Escolhe o mês pelo nome, de Janeiro a Dezembro.
        </HelpItem>
        <HelpItem term="Seletor de ano">
          Oferece cinco anos: do ano atual menos dois até o ano atual mais dois.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Indicadores"
        description="Os cinco cartões do topo."
        icon={<DollarSign size={18} />}
      >
        <HelpItem term="Total Vendas">
          Valor vendido no mês, com a quantidade de vendas e de unidades vendidas.
        </HelpItem>
        <HelpItem term="Total Compras">
          Valor comprado no mês, com a quantidade de compras.
        </HelpItem>
        <HelpItem term="Fabricado">
          Quantidade de unidades fabricadas no mês, com o número de fabricações.
        </HelpItem>
        <HelpItem term="Lucro Bruto">
          Vendas menos o custo de fabricação. Fica verde quando positivo e vermelho quando negativo.
        </HelpItem>
        <HelpItem term="Lucro Líquido">
          Vendas menos a soma de compras e custo de fabricação. Também alterna entre verde e vermelho
          conforme o sinal.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O custo considerado é o custo total de fabricação do período.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Gráficos"
        description="Comparativos mensais e movimento diário."
        icon={<BarChart3 size={18} />}
        tone="neutral"
      >
        <HelpItem term="Vendas vs Custo de Fabricação">
          Barras com vendas e custo de cada mês do ano selecionado.
        </HelpItem>
        <HelpItem term="Lucro Bruto Mensal e Lucro Líquido Mensal">
          Barras por mês calculadas com as mesmas fórmulas dos cartões.
        </HelpItem>
        <HelpItem term="Vendas vs Compras + Custo">
          Compara as vendas do mês com a soma de compras e custo de fabricação.
        </HelpItem>
        <HelpItem term="Fabricação por Dia e Vendas por Dia">
          Mostram as unidades fabricadas e o valor vendido em cada dia do mês selecionado.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
