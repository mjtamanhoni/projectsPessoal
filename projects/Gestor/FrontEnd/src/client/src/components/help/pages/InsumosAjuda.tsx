import { Filter, Info, ListChecks, Package, RotateCcw } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function InsumosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista e gerencia os insumos cadastrados."
        icon={<Package size={18} />}
      >
        <p>
          A tela mostra os insumos com código, nome, unidade, custo médio, fornecedor e marca.
          Os filtros e a busca restringem os itens exibidos.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem quais insumos aparecem na lista."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Busca">
          Filtra por nome, fornecedor ou marca.
        </HelpItem>
        <HelpItem term="Status">
          Mostra apenas ativos, apenas inativos ou todos. O padrão é Ativos.
        </HelpItem>
        <HelpItem term="Limpar">
          Limpa a busca e volta o status para Ativos.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Colunas"
        description="Dados exibidos em cada linha."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Código">
          Identificador do insumo, com ordenação.
        </HelpItem>
        <HelpItem term="Nome">
          Nome do insumo, com ordenação.
        </HelpItem>
        <HelpItem term="Unidade">
          Unidade de medida cadastrada.
        </HelpItem>
        <HelpItem term="Custo Medio">
          Custo médio exibido com seis casas decimais.
        </HelpItem>
        <HelpItem term="Fornecedor / Marca">
          Nomes do fornecedor e da marca vinculados. Sem vínculo, aparece um traço.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações e botões"
        description="Cadastro, edição e manutenção."
        icon={<RotateCcw size={18} />}
        tone="neutral"
      >
        <HelpItem term="Novo Insumo">
          Abre o popup de cadastro. Aparece conforme a permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Ações de cada linha. Editar abre o popup preenchido; Excluir pede confirmação.
        </HelpItem>
        <HelpItem term="Recalcular">
          Abre o popup que recalcula estoque e custo médio.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega a lista a partir do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Gera a impressão da lista filtrada.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          A busca, o status e o custo médio exibido refletem apenas o que está carregado na tela.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
