import {
  ArrowLeftRight,
  Filter,
  ListChecks,
  MoreHorizontal,
  ShieldCheck,
  Table2,
  Tags,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function CategoriasAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Cadastra as categorias usadas em contas a pagar e contas a receber."
        icon={<Tags size={18} />}
      >
        <p>
          A tela tem duas abas: <strong>Categorias Pagar</strong> e <strong>Categorias Receber</strong>. Cada
          aba tem sua própria lista. As categorias classificam os lançamentos e aparecem nos relatórios
          financeiros.
        </p>
        <HelpNote>
          Uma categoria de pagar não aparece nas contas a receber, e vice-versa. Cadastre cada uma na aba
          correta.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo do uso"
        description="Como navegar e cadastrar."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Escolha a aba">
          Use os botões <strong>Categorias Pagar</strong> ou <strong>Categorias Receber</strong> para trocar
          a lista exibida.
        </HelpItem>
        <HelpItem term="2. Localize">
          Use a busca por nome ou descrição e o filtro de status para achar uma categoria.
        </HelpItem>
        <HelpItem term="3. Cadastre">
          Clique em <strong>Nova Categoria</strong> e preencha o formulário.
        </HelpItem>
        <HelpItem term="4. Ajuste">
          Use o menu de ações da linha para <strong>Editar</strong> ou <strong>Excluir</strong>.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Filtros e barra de título"
        description="Controles do topo da lista."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Busca">
          Procura por nome ou descrição. Ignora acentos e maiúsculas/minúsculas.
        </HelpItem>
        <HelpItem term="Status">
          <strong>Ativas</strong> mostra só categorias em uso; <strong>Inativas</strong> mostra as
          desativadas; <strong>Todas</strong> mostra as duas. O padrão é Ativas.
        </HelpItem>
        <HelpItem term="Limpar">
          Limpa a busca e volta o status para Ativas.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Exporta a lista filtrada da aba atual para PDF.
        </HelpItem>
        <HelpItem term="Nova Categoria">
          Abre o cadastro na aba atual. Só aparece com permissão de Incluir.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de categorias"
        description="Cada linha é uma categoria da aba atual."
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
              <td>Número da categoria dentro da empresa.</td>
            </tr>
            <tr>
              <td>Nome</td>
              <td>Nome da categoria.</td>
            </tr>
            <tr>
              <td>Descrição</td>
              <td>Descrição. Sem descrição, aparece “-”.</td>
            </tr>
            <tr>
              <td>Ativo</td>
              <td>Sim para categorias em uso; Não para as desativadas.</td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>Menu com Editar e Excluir.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Menu de ações e regras"
        description="Operações e cuidados."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Altera nome, descrição e o status Ativo. Exige permissão de Editar.
        </HelpItem>
        <HelpItem term="Excluir">
          Remove a categoria. Exige permissão de Excluir.
        </HelpItem>
        <HelpItem term="Categoria em uso">
          Se a categoria já estiver vinculada a contas, prefira apenas desativá-la em vez de excluir.
        </HelpItem>
        <HelpNote>
          <ShieldCheck size={14} className="mr-1 inline" />
          <ArrowLeftRight size={14} className="mx-1 inline" />
          A aba ativa define onde a categoria é salva. Ao cadastrar, confirme se está em Pagar ou Receber.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
