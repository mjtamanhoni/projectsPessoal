import {
  AlertTriangle,
  Filter,
  ListChecks,
  MoreHorizontal,
  Plus,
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

export function LancamentosAutomaticosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Define como o sistema cria lançamentos financeiros automaticamente a partir de vendas, compras de insumo e serviços prestados."
        icon={<Wallet size={18} />}
      >
        <p>
          Cada configuração liga uma <strong>origem</strong> (venda, compra ou serviço) a um{' '}
          <strong>tipo de lançamento</strong> (a pagar ou a receber), a uma <strong>categoria</strong> e a um prazo
          de vencimento. Quando o evento acontece, o financeiro usa essa regra.
        </p>
        <HelpNote>
          Configurações com <strong>Ativo = Não</strong> são ignoradas. Use a coluna Ativo para ligar e desligar
          uma regra sem precisar excluí-la.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Barra de título e botões"
        description="O que aparece no topo da tela."
        icon={<Plus size={18} />}
      >
        <HelpItem term="Nova Configuração">
          Abre o popup de cadastro. O botão só aparece com permissão de <strong>Incluir</strong>.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Exporta a lista atual para PDF com Código, Origem, Tipo, Categoria ID, Dias de vencimento e Ativo.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de configurações"
        description="Cada linha é uma regra. Clique nos títulos para ordenar."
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
              <td>Código</td>
              <td>Identificador da configuração.</td>
            </tr>
            <tr>
              <td>Origem</td>
              <td>
                <strong>Venda de Produto Fabricado</strong>, <strong>Compra de Insumo</strong> ou{' '}
                <strong>Serviço Prestado</strong>.
              </td>
            </tr>
            <tr>
              <td>Tipo</td>
              <td>
                <strong>Contas a Pagar</strong> (tipo <code>pagar</code>) ou <strong>Contas a Receber</strong>{' '}
                (demais valores).
              </td>
            </tr>
            <tr>
              <td>Categoria ID</td>
              <td>
                Código da categoria financeira. A coluna mostra o ID; abra a configuração para ver o nome da
                categoria escolhida.
              </td>
            </tr>
            <tr>
              <td>Dias Venc.</td>
              <td>Prazo, em dias, usado para o vencimento do lançamento gerado.</td>
            </tr>
            <tr>
              <td>Ativo</td>
              <td>
                <strong>Sim</strong> aplica a regra; <strong>Não</strong> ignora.
              </td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Menu de ações da linha"
        description="Abre pelo botão de três pontos (⋮) na coluna de ações."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Abre o popup com os dados da regra para alteração.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão da configuração.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Regras e cuidados"
        description="Detalhes que evitam lançamentos errados."
        icon={<ListChecks size={18} />}
        tone="danger"
      >
        <HelpItem term="Uma regra por origem/tipo">
          Evite manter duas regras ativas para a mesma origem e o mesmo tipo, pois a escolha pode ficar
          imprevisível. Prefira editar a existente.
        </HelpItem>
        <HelpItem term="Categoria por tipo">
          A lista de categorias muda conforme o tipo de lançamento (pagar ou receber). Escolha o tipo antes da
          categoria.
        </HelpItem>
        <HelpItem term="Template de descrição">
          As variáveis <code>{'{nome}'}</code>, <code>{'{quantidade}'}</code> e <code>{'{cliente}'}</code> são
          substituídas na descrição do lançamento gerado.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Excluir uma configuração não apaga lançamentos já gerados. Ela só deixa de valer para os próximos.
        </HelpNote>
        <HelpNote>
          <Filter size={14} className="mr-1 inline" />
          Esta tela não tem busca nem filtro de status. Para achar uma regra, ordene pela coluna desejada.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
