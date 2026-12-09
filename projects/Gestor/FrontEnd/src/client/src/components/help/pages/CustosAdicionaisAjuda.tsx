import { Filter, ListChecks, Receipt, RefreshCw, Tags } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function CustosAdicionaisAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Gerencia os tipos de custos adicionais usados nos produtos e fabricações."
        icon={<Receipt size={18} />}
      >
        <p>
          A lista mostra os tipos de custo adicional cadastrados, com nome e situação. Esses tipos
          alimentam os adicionais e os custos das fabricações.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem quais tipos aparecem na lista."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Busca">
          Busca por nome do tipo. O botão Limpar apaga a busca e volta o status para Ativos.
        </HelpItem>
        <HelpItem term="Status">
          Filtra por Ativos, Inativos ou Todos. O padrão é Ativos.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega a lista de tipos do servidor.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Colunas"
        description="Informações de cada tipo de custo."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Código / Nome">
          Identificação do tipo de custo adicional.
        </HelpItem>
        <HelpItem term="Ativo">
          Mostra Sim ou Não conforme a situação do tipo.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações e botões"
        description="Operações disponíveis na tela."
        icon={<Tags size={18} />}
        tone="neutral"
      >
        <HelpItem term="Novo Tipo">
          Abre o formulário de cadastro. Só aparece conforme a permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Os ícones de cada linha editam ou excluem o tipo. O botão de excluir abre uma confirmação.
        </HelpItem>
        <HelpItem term="Imprimir">
          Imprime a lista filtrada com Código, Nome e Ativo.
        </HelpItem>
        <HelpNote>
          <RefreshCw size={14} className="mr-1 inline" />
          A lista vazia exibe a mensagem de nenhum tipo de custo cadastrado.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
