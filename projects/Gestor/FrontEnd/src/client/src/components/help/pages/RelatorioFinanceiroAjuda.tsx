import {
  BarChart3,
  Download,
  Filter,
  Info,
  ListChecks,
  Table2,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function RelatorioFinanceiroAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Reúne os relatórios financeiros em três abas: Resumo Financeiro, Contas a Receber e Contas a Pagar."
        icon={<BarChart3 size={18} />}
      >
        <p>
          Use as abas do topo para alternar entre os relatórios. Todas permitem filtrar por período e gerar um
          PDF da relação.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Os dados vêm de contas a receber e contas a pagar já cadastradas. Esta tela é somente leitura.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Resumo Financeiro"
        description="Aba com os totais do período."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Filtros">
          Data Início, Data Fim e Status (Ambos, Pendente ou Pago/Recebido). O botão{' '}
          <strong>Filtrar</strong> aplica; <strong>Limpar</strong> volta ao mês atual.
        </HelpItem>
        <HelpItem term="Cartões de contas">
          Mostram, para receber e para pagar, o total geral, o valor recebido/pago e o pendente.
        </HelpItem>
        <HelpItem term="Resumo Geral">
          Traz o <strong>Saldo Previsto</strong> (a receber menos a pagar) e a quantidade de contas pendentes
          em cada lado.
        </HelpItem>
        <HelpItem term="Exportar PDF">
          Gera o resumo com indicadores e as listas de contas a receber e a pagar do período.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Contas a Receber / Contas a Pagar"
        description="Abas com a relação detalhada."
        icon={<Table2 size={18} />}
      >
        <HelpItem term="Filtros">
          Período, Status e, conforme a aba, Cliente ou Fornecedor e Categoria. O botão{' '}
          <strong>Filtrar</strong> aplica e <strong>Limpar</strong> zera.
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
              <td>Descrição</td>
              <td>Descrição da conta.</td>
            </tr>
            <tr>
              <td>Cliente / Fornecedor</td>
              <td>Vinculado à conta.</td>
            </tr>
            <tr>
              <td>Valor</td>
              <td>Valor da conta.</td>
            </tr>
            <tr>
              <td>Vencimento</td>
              <td>Data de vencimento.</td>
            </tr>
            <tr>
              <td>Categoria</td>
              <td>Categoria do lançamento.</td>
            </tr>
            <tr>
              <td>Status</td>
              <td>Recebido/Pago ou Pendente.</td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpItem term="Exportar PDF">
          Gera a relação com os filtros aplicados. Fica indisponível quando a lista está vazia.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Exportar PDF e confirmação"
        description="Como o PDF é disponibilizado."
        icon={<Download size={18} />}
        tone="neutral"
      >
        <HelpItem term="Confirmação">
          Ao exportar, aparece o popup <strong>Visualizar Relatório</strong>.
        </HelpItem>
        <HelpItem term="Visualizar">
          Abre o PDF na tela para imprimir ou salvar.
        </HelpItem>
        <HelpItem term="Cancelar / X / clicar fora">
          Baixa o PDF gerado.
        </HelpItem>
        <HelpNote>
          <Filter size={14} className="mr-1 inline" />
          Ajuste os filtros antes de exportar: o PDF usa exatamente o que está na tela.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
