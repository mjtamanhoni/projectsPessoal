import {
  AlertTriangle,
  BarChart3,
  CircleDollarSign,
  FileText,
  Filter,
  ListChecks,
  Menu,
  Table2,
  Wallet,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function TitulosPagarAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Gerencia títulos a pagar e os pagamentos informados para cada título."
        icon={<Wallet size={18} />}
      >
        <p>
          Diferente de Contas a Pagar, aqui um título pode receber vários pagamentos parciais até quitar o
          saldo. A tela mostra totais, a relação de títulos e permite lançar pagamentos, gerar relatório e
          ver os pagamentos de cada título.
        </p>
        <HelpNote>
          O status do título é recalculado automaticamente a cada pagamento incluído ou excluído.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo do uso"
        description="O fluxo mais comum."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Cadastre o título">
          Clique em <strong>Novo Título</strong> (permissão de Incluir). É possível gerar parcelas no
          cadastro.
        </HelpItem>
        <HelpItem term="2. Informe pagamentos">
          No menu da linha use <strong>Informar Pagamento</strong> para registrar um valor total ou parcial.
        </HelpItem>
        <HelpItem term="3. Acompanhe">
          Expanda a linha em <strong>Ver</strong> para listar os pagamentos registrados.
        </HelpItem>
        <HelpItem term="4. Relatório">
          O botão <strong>Relatório</strong> abre a visão com totais, relação e pagamentos efetivados.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Indicadores"
        description="Os cartões do topo."
        icon={<CircleDollarSign size={18} />}
      >
        <HelpItem term="Total de Títulos a Pagar">
          Soma dos valores totais dos títulos.
        </HelpItem>
        <HelpItem term="Total de Pagamentos Efetivados">
          Soma de tudo que já foi pago.
        </HelpItem>
        <HelpItem term="Saldo">
          Títulos menos pagamentos efetivados.
        </HelpItem>
        <HelpItem term="Total em Atraso">
          Soma dos saldos dos títulos atrasados, com a quantidade.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Filtros e tabela"
        description="Como localizar títulos."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Status">
          Filtro múltiplo: Pendente, Parcial, Atrasado, Cancelado e Baixado. O padrão exclui os baixados.
        </HelpItem>
        <HelpItem term="Limpar">
          Volta o filtro de status para o padrão.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega títulos e pagamentos.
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
              <td>Pagamentos (Ver)</td>
              <td>Expande a linha com os pagamentos registrados do título.</td>
            </tr>
            <tr>
              <td>Credor</td>
              <td>Quem recebe, com a descrição logo abaixo.</td>
            </tr>
            <tr>
              <td>Documento</td>
              <td>Número do documento (nota, boleto etc.).</td>
            </tr>
            <tr>
              <td>Valor Total</td>
              <td>Valor original do título.</td>
            </tr>
            <tr>
              <td>Pago</td>
              <td>Total já pago.</td>
            </tr>
            <tr>
              <td>Saldo</td>
              <td>Quanto falta pagar.</td>
            </tr>
            <tr>
              <td>Vencimento</td>
              <td>Data de vencimento e número da parcela, quando parcelado.</td>
            </tr>
            <tr>
              <td>Status</td>
              <td>Pendente, Parcial, Atrasado, Baixado ou Cancelado.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>Menu com Editar, Excluir e Informar Pagamento.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Ações e gráficos"
        description="Operações da linha e demonstrativos."
        icon={<Menu size={18} />}
      >
        <HelpItem term="Editar">
          Altera o título. Exige permissão de Editar.
        </HelpItem>
        <HelpItem term="Informar Pagamento">
          Abre o popup de pagamento. Só aparece em títulos com saldo em aberto. Exige permissão de Baixar.
        </HelpItem>
        <HelpItem term="Excluir">
          Remove o título e todos os pagamentos vinculados.
        </HelpItem>
        <HelpItem term="Gráfico comparativo">
          Compara Total de Títulos com Total Pago.
        </HelpItem>
        <HelpItem term="Gráfico mensal">
          Mostra, mês a mês, total e pago dos títulos em aberto.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          <FileText size={14} className="mx-1 inline" />
          <BarChart3 size={14} className="mx-1 inline" />
          Excluir título é sem desfazer e apaga também os pagamentos. Para corrigir um pagamento, exclua só o
          pagamento pela expansão da linha.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
