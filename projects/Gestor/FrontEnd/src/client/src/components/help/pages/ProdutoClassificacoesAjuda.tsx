import { Filter, Info, ListChecks, Tags } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ProdutoClassificacoesAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista e gerencia as classificações de produtos."
        icon={<Tags size={18} />}
      >
        <p>
          A tela mostra as classificações cadastradas com código, nome e situação. Os filtros e a
          busca restringem os itens exibidos.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem quais classificações aparecem."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Busca">
          Filtra pelo nome da classificação.
        </HelpItem>
        <HelpItem term="Status">
          Mostra apenas ativas, apenas inativas ou todas. O padrão é Ativas.
        </HelpItem>
        <HelpItem term="Limpar">
          Limpa a busca e volta o status para Ativas.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Colunas"
        description="Dados exibidos em cada linha."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Código">
          Identificador da classificação, com ordenação.
        </HelpItem>
        <HelpItem term="Nome">
          Nome da classificação, com ordenação.
        </HelpItem>
        <HelpItem term="Ativo">
          Exibe Sim em verde para ativas e Não em vermelho para inativas.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações e botões"
        description="Cadastro, edição e manutenção."
        icon={<Tags size={18} />}
        tone="neutral"
      >
        <HelpItem term="Nova Classificação">
          Abre o popup de cadastro. Aparece conforme a permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Ações de cada linha. Editar abre o popup preenchido; Excluir pede confirmação.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega a lista a partir do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Gera a impressão da lista filtrada.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          A situação é determinada pelo campo de status do cadastro.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
