import { Filter, Info, ListChecks, PackageCheck, Plus } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function UsoConsumoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Registra e lista o uso e consumo de produtos fabricados."
        icon={<PackageCheck size={18} />}
      >
        <p>
          A tela mostra os registros de uso e consumo com código, produto, quantidade, data e motivo.
          Os registros são carregados do servidor e filtrados pelo período informado.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem o período dos registros exibidos."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Data inicial / Data final">
          Aplicadas à data do uso. Por padrão, o período vem do primeiro ao último dia do mês corrente.
        </HelpItem>
        <HelpItem term="Limpar">
          Remove as datas e passa a exibir todos os registros, sem restrição de período.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Colunas"
        description="Dados exibidos em cada linha."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Código">
          Identificador do registro, com ordenação.
        </HelpItem>
        <HelpItem term="Produto">
          Nome do produto fabricado, com ordenação.
        </HelpItem>
        <HelpItem term="Quantidade">
          Quantidade usada ou consumida, com ordenação.
        </HelpItem>
        <HelpItem term="Data">
          Data do uso, com ordenação.
        </HelpItem>
        <HelpItem term="Motivo">
          Motivo informado no registro, com ordenação.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações e botões"
        description="Cadastro, edição e manutenção."
        icon={<Plus size={18} />}
      >
        <HelpItem term="Novo Uso">
          Abre o popup de cadastro. O botão aparece conforme a permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Editar busca o registro atualizado e abre o popup preenchido; Excluir pede confirmação.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega a lista a partir do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Gera a impressão da lista filtrada com Código, Produto, Quantidade, Data e Motivo.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Ao cadastrar um novo uso, o formulário é reiniciado para um novo lançamento e a lista é
          atualizada.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
