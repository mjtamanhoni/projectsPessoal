import {
  AlertTriangle,
  CheckCircle,
  Filter,
  ListChecks,
  MoreHorizontal,
  RotateCcw,
  ShieldCheck,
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

export function ContasReceberAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Controla os valores que a empresa tem a receber. Cada registro é uma conta com cliente, valor, vencimento e situação."
        icon={<Wallet size={18} />}
      >
        <p>
          Uma conta pode estar <strong>Pendente</strong> (ainda não recebida), <strong>Atrasada</strong>{' '}
          (venceu sem baixa) ou <strong>Recebida</strong> (já baixada). A tela mostra a situação atual e
          permite cadastrar, baixar (receber) e estornar.
        </p>
        <HelpNote>
          Contas recebidas guardam a data e o valor efetivamente recebido. Para desfazer um recebimento, use{' '}
          <strong>Estornar Recebimento</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo do uso"
        description="O fluxo mais comum: filtrar, cadastrar e baixar."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Filtre o período">
          Escolha Data Início, Data Fim e o Status desejado. O padrão mostra o mês atual com status Aberto.
        </HelpItem>
        <HelpItem term="2. Cadastre a conta">
          Clique em <strong>Nova Conta</strong> (exige permissão de Incluir) e preencha cliente, descrição,
          valor e vencimento. É possível gerar parcelas no cadastro.
        </HelpItem>
        <HelpItem term="3. Baixe a conta">
          No menu de ações da linha use <strong>Baixar Conta</strong> para informar a data e o valor recebido.
        </HelpItem>
        <HelpItem term="4. Estorne se precisar">
          Em uma conta recebida, use <strong>Estornar Recebimento</strong> para voltar a conta para pendente.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Barra de título e filtros"
        description="Controles do topo da tela."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Data Início / Data Fim">
          Limitam a lista pela data de vencimento. O padrão é o primeiro e o último dia do mês atual.
        </HelpItem>
        <HelpItem term="Status">
          <strong>Aberto</strong> mostra só contas pendentes; <strong>Recebido</strong> mostra as já baixadas;{' '}
          <strong>Ambos</strong> mostra tudo. O padrão é Aberto.
        </HelpItem>
        <HelpItem term="Limpar">
          Volta as datas para o mês atual e o status para Aberto.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Exporta a lista atual para PDF.
        </HelpItem>
        <HelpItem term="Nova Conta">
          Abre o cadastro. Só aparece com permissão de Incluir em contas a receber.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de contas"
        description="Cada linha é uma conta a receber."
        icon={<Table2 size={18} />}
      >
        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Coluna</th>
              <th scope="col">O que significa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vencimento</td>
              <td>Data em que a conta deve ser recebida.</td>
            </tr>
            <tr>
              <td>Cliente</td>
              <td>Cliente vinculado à conta.</td>
            </tr>
            <tr>
              <td>Valor</td>
              <td>Valor original da conta.</td>
            </tr>
            <tr>
              <td>Descrição</td>
              <td>Descrição do lançamento.</td>
            </tr>
            <tr>
              <td>Status</td>
              <td>Recebido, Atrasado ou Pendente.</td>
            </tr>
            <tr>
              <td>Data Recebimento</td>
              <td>Data da baixa. Aparece “-” enquanto não recebida.</td>
            </tr>
            <tr>
              <td>Valor Recebido</td>
              <td>Valor efetivamente baixado. Aparece “-” enquanto não recebida.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>Menu com as operações permitidas para o seu usuário.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Menu de ações da linha"
        description="Abre pelo botão de três pontos na coluna Ações."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Altera a conta. Disponível apenas enquanto ela não estiver recebida.
        </HelpItem>
        <HelpItem term="Baixar Conta">
          Registra o recebimento. Exige permissão de Baixar.
        </HelpItem>
        <HelpItem term="Estornar Recebimento">
          Desfaz a baixa e devolve a conta para pendente. Exige permissão de Estornar.
        </HelpItem>
        <HelpItem term="Excluir">
          Remove a conta. Disponível apenas para contas não recebidas.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Regras e permissões"
        description="Pontos de atenção ao operar a tela."
        icon={<ShieldCheck size={18} />}
        tone="danger"
      >
        <HelpItem term="Baixa com valor diferente">
          Se o valor recebido for diferente do original, o sistema abre uma revisão para tratar a diferença
          (acréscimo, desconto ou novo lançamento).
        </HelpItem>
        <HelpItem term="Estorno">
          O estorno apenas desfaz o recebimento; ele não apaga a conta.
        </HelpItem>
        <HelpItem term="Permissões">
          Incluir, editar, baixar, estornar e excluir dependem das permissões do seu usuário.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          <RotateCcw size={14} className="mx-1 inline" />
          <CheckCircle size={14} className="mx-1 inline" />
          Excluir é sem desfazer. Prefira estornar ou ajustar quando quiser manter o histórico.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
