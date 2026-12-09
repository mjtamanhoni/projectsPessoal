import { Filter, Info, ListChecks, Package, RefreshCw, Workflow } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EncomendasAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Cadastro e acompanhamento das encomendas de produtos."
        icon={<Package size={18} />}
      >
        <p>
          A tela lista as encomendas por período e situação, permite cadastrar, editar, excluir e
          alterar a etapa de cada pedido. Ao expandir uma linha aparecem os itens, o endereço de
          entrega e as formas de pagamento.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem o período e as situações exibidas."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Período">
          Datas de início e fim aplicadas à data da encomenda. O padrão é o mês corrente.
        </HelpItem>
        <HelpItem term="Situação">
          Seleção múltipla entre Aguardando, Em produção, Finalizado, Saiu p/ Entrega, Entregue e
          Cancelada. O padrão marca Aguardando, Em produção, Finalizado e Saiu p/ Entrega.
        </HelpItem>
        <HelpItem term="Limpar">
          Zera o período e volta a situação para o padrão.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Lista e colunas"
        description="Cada linha representa uma encomenda."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Colunas">
          #, Cliente, Data Encomenda, Data Entrega, Situação, Qtd. Itens e Valor Total, além da
          coluna de ações.
        </HelpItem>
        <HelpItem term="Expandir">
          A seta da linha carrega os itens, o endereço de entrega (com link para o Maps quando há
          coordenadas) e as formas de pagamento registradas.
        </HelpItem>
        <HelpItem term="Cartões do dia">
          Acima da tabela, cada situação mostra a quantidade e o valor total das encomendas com data
          de hoje.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Situações e etapas"
        description="Significado de cada situação."
        icon={<Workflow size={18} />}
        tone="neutral"
      >
        <HelpItem term="Aguardando">
          Encomenda aguardando o início da produção.
        </HelpItem>
        <HelpItem term="Em produção">
          Encomenda em produção.
        </HelpItem>
        <HelpItem term="Finalizado">
          Produção finalizada; gera a venda do pedido.
        </HelpItem>
        <HelpItem term="Saiu p/ Entrega / Entregue / Cancelada">
          Respectivamente saiu para entrega ao cliente, entregue ao cliente e encomenda cancelada.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações e atualização"
        description="Botões da tela e do menu da linha."
        icon={<RefreshCw size={18} />}
        tone="neutral"
      >
        <HelpItem term="Nova Encomenda">
          Abre o formulário de cadastro. Exige permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Ficam no menu da linha e só aparecem enquanto a situação é Aguardando ou Em produção.
        </HelpItem>
        <HelpItem term="Visualizar / Cupom / Alterar Etapa">
          Visualizar abre os detalhes; Cupom aparece quando a encomenda já tem venda; Alterar Etapa
          segue as transições permitidas e exige permissão de baixa.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega a lista. Com atualização automática ativa, a tela também recarrega sozinha no
          intervalo configurado nas Configurações.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          A edição e a exclusão ficam indisponíveis a partir da situação Finalizado.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
