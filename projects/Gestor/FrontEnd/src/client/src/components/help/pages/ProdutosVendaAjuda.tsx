import { Filter, Info, ListChecks, Package, Plus, Tags } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ProdutosVendaAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Cadastro dos produtos comercializáveis e dos seus itens removíveis ou adicionáveis."
        icon={<Package size={18} />}
      >
        <p>
          Cada produto de venda pode ter origem em um produto fabricado, uma classificação, um preço e
          uma lista de itens com ordem. Os itens ficam na expansão da linha.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Localize os produtos da lista."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Busca">
          Filtra por nome, descrição ou classificação.
        </HelpItem>
        <HelpItem term="Status">
          <strong>Ativos</strong> é o padrão; <strong>Inativos</strong> mostra só os desativados;{' '}
          <strong>Todos</strong> mostra os dois.
        </HelpItem>
        <HelpItem term="Limpar">
          Apaga a busca e volta o status para Ativos.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Lista"
        description="Colunas exibidas."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Expandir">
          A seta abre os itens do produto de venda.
        </HelpItem>
        <HelpItem term="Código / Nome">
          Identificam o produto.
        </HelpItem>
        <HelpItem term="Origem">
          Produto fabricado de origem, quando houver; caso contrário, aparece um traço.
        </HelpItem>
        <HelpItem term="Classificação">
          Classificação do produto, quando houver.
        </HelpItem>
        <HelpItem term="Preço / Ativo">
          Valor em reais e situação do produto.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Itens do produto"
        description="Tabela mostrada ao expandir a linha."
        icon={<Tags size={18} />}
        tone="neutral"
      >
        <HelpItem term="Cód / Item / Ordem">
          Identificam o item e a sua ordem de exibição.
        </HelpItem>
        <HelpItem term="Remover / Adicionar">
          Indicam se o item pode ser removido ou adicionado pelo cliente.
        </HelpItem>
        <HelpItem term="Adicional de Preço">
          Mostra o adicional vinculado com o valor, ou Grátis quando não há adicional.
        </HelpItem>
        <HelpItem term="Adicionar / Atualizar">
          O botão Adicionar abre o cadastro de item; Atualizar recarrega os itens do produto.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações da tela"
        description="O que dá para fazer no topo e nas linhas."
        icon={<Plus size={18} />}
      >
        <HelpItem term="Novo Produto">
          Abre o cadastro. Exige permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Ficam no menu da linha. Editar abre o cadastro já preenchido.
        </HelpItem>
        <HelpItem term="Imprimir e Atualizar">
          Imprimir gera a lista filtrada; Atualizar recarrega os dados do servidor.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Excluir um produto de venda também exclui os itens vinculados a ele.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
