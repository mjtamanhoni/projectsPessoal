import { AlertTriangle, Filter, Info, ListChecks, PackageX, Plus } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function PerdasProdutoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Registra e lista as perdas de produtos fabricados."
        icon={<PackageX size={18} />}
      >
        <p>
          A tela mostra as perdas de produtos fabricados com código, produto, quantidade, data e
          motivo. Os registros são carregados do servidor e filtrados pelo período informado.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem o período das perdas exibidas."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Data inicial / Data final">
          Aplicadas à data da perda. Por padrão, o período vem do primeiro ao último dia do mês
          corrente.
        </HelpItem>
        <HelpItem term="Limpar">
          Remove as datas e passa a exibir todas as perdas, sem restrição de período.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Colunas"
        description="Dados exibidos em cada linha."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Código">
          Identificador da perda, com ordenação.
        </HelpItem>
        <HelpItem term="Produto">
          Nome do produto fabricado perdido, com ordenação.
        </HelpItem>
        <HelpItem term="Quantidade">
          Quantidade perdida, com ordenação.
        </HelpItem>
        <HelpItem term="Data">
          Data da perda, com ordenação.
        </HelpItem>
        <HelpItem term="Motivo">
          Motivo informado na perda, com ordenação.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações e botões"
        description="Cadastro, edição e manutenção."
        icon={<Plus size={18} />}
      >
        <HelpItem term="Nova Perda">
          Abre o popup de cadastro. O botão aparece conforme a permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Editar busca a perda atualizada e abre o popup preenchido; Excluir pede confirmação.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega a lista a partir do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Gera a impressão da lista filtrada com Código, Produto, Quantidade, Data e Motivo.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Ao cadastrar uma nova perda, o formulário é reiniciado para um novo lançamento e a lista é
          atualizada.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
