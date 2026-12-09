import {
  ArrowLeft,
  CreditCard,
  Download,
  Info,
  ListChecks,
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

export function RelatorioCategoriasAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista, em modo somente leitura, as categorias de recebimento e de pagamento."
        icon={<ListChecks size={18} />}
      >
        <p>
          A tela começa com duas opções: <strong>Categorias de Recebimento</strong> (contas a receber) e{' '}
          <strong>Categorias de Pagamento</strong> (contas a pagar). Ao escolher uma, aparece a lista
          correspondente e a opção de gerar PDF.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Não há busca, filtro nem edição aqui. Para cadastrar ou alterar categorias, use a tela{' '}
          <strong>Categorias</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Escolha do tipo"
        description="Os dois cartões da tela inicial."
        icon={<CreditCard size={18} />}
      >
        <HelpItem term="Categorias de Recebimento">
          Mostra as categorias usadas em contas a receber.
        </HelpItem>
        <HelpItem term="Categorias de Pagamento">
          Mostra as categorias usadas em contas a pagar.
        </HelpItem>
        <HelpItem term="Link direto">
          A tela aceita o parâmetro de endereço <code>?tipo=receber</code> ou <code>?tipo=pagar</code> para já
          abrir no tipo desejado.
        </HelpItem>
        <HelpItem term="Voltar">
          Depois de abrir um tipo, o botão “← Voltar” retorna aos dois cartões.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Lista e contagem"
        description="O que aparece depois de escolher o tipo."
        icon={<Table2 size={18} />}
      >
        <HelpItem term="Contagem">
          O texto “N categoria(s) encontrada(s)” mostra o total da listagem do tipo escolhido.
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
              <td>Nome</td>
              <td>Nome da categoria.</td>
            </tr>
            <tr>
              <td>Descrição</td>
              <td>Descrição da categoria. Sem descrição, aparece “-”.</td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpNote>
          Lista vazia exibe “Nenhuma categoria encontrada” e desabilita a exportação.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Exportar PDF"
        description="Gera a relação do tipo aberto."
        icon={<Download size={18} />}
      >
        <HelpItem term="Exportar PDF">
          Monta o PDF com o título “Relação de Categorias - Receber” ou “Relação de Categorias - Pagar”,
          conforme o tipo aberto, com data de emissão e as colunas Nome e Descrição.
        </HelpItem>
        <HelpItem term="Confirmação">
          Depois de gerar, aparece o popup <strong>Visualizar Relatório</strong> para escolher entre visualizar
          e baixar.
        </HelpItem>
        <HelpNote>
          <Wallet size={14} className="mr-1 inline" />
          <ArrowLeft size={14} className="mx-1 inline" />
          O PDF usa apenas o tipo que está aberto na tela. Volte e escolha o outro tipo para exportar as
          categorias restantes.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
