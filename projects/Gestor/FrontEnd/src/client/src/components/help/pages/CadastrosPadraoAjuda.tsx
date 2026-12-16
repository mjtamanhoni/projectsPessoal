import { useLocation } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CopyCheck,
  Info,
  ListChecks,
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
import { padraoTabelas } from '@/lib/padraoConfig';
import { ProdutoVendaRotinaAjuda } from './ProdutoVendaRotinaAjuda';

export const PADRAO_AJUDA_ROTAS: Record<string, { tabela?: string; titulo: string }> = {
  '/padrao/marcas': { tabela: 'marca', titulo: 'Marcas Padrão' },
  '/padrao/classificacoes': { tabela: 'produto_classificacao', titulo: 'Classificações Padrão' },
  '/padrao/insumos': { tabela: 'insumo', titulo: 'Insumos Padrão' },
  '/padrao/adicionais': { tabela: 'adicional', titulo: 'Adicionais Padrão' },
  '/padrao/custos-adicionais': { tabela: 'custo_adicional_tipo', titulo: 'Custos Adicionais Padrão' },
  '/padrao/produtos-fabricados': { tabela: 'produto_fabricado', titulo: 'Produtos Fabricados Padrão' },
  '/padrao/receitas': { tabela: 'receita_ingrediente', titulo: 'Receitas Padrão' },
  '/padrao/produtos-adicionais': { tabela: 'produto_adicional', titulo: 'Produtos x Adicionais Padrão' },
  '/padrao/produtos-venda': { tabela: 'produto_venda', titulo: 'Produtos de Venda Padrão' },
  '/padrao/produtos-venda-itens': {
    tabela: 'produto_venda_item',
    titulo: 'Itens de Produto de Venda Padrão',
  },
  '/padrao/adicionais-classificacoes': {
    tabela: 'adicional_produto_classificacao',
    titulo: 'Adicionais x Classificações Padrão',
  },
  '/padrao/pacotes': { tabela: 'pacote', titulo: 'Pacotes Padrão' },
  '/padrao/pacotes-itens': { tabela: 'pacote_item', titulo: 'Itens de Pacote Padrão' },
  '/padrao/replicar': { titulo: 'Replicar Cadastros Padrão' },
};

const ROTAS_ROTINA_PRODUTO_VENDA = new Set([
  '/padrao/marcas',
  '/padrao/classificacoes',
  '/padrao/insumos',
  '/padrao/adicionais',
  '/padrao/adicionais-classificacoes',
  '/padrao/custos-adicionais',
  '/padrao/produtos-fabricados',
  '/padrao/receitas',
  '/padrao/produtos-adicionais',
  '/padrao/produtos-venda',
  '/padrao/produtos-venda-itens',
]);

const TIPO_LABEL: Record<string, string> = {
  text: 'Texto',
  textarea: 'Texto longo',
  number: 'Número',
  boolean: 'Sim/Não',
  select: 'Seleção',
  currency: 'Moeda (R$)',
  foto: 'Foto',
};

function AjudaReplicar() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Aplica o catálogo padrão em uma empresa de destino."
        icon={<CopyCheck size={18} />}
      >
        <p>
          A replicação copia os registros do catálogo padrão (marcas, insumos, produtos, receitas,
          vínculos e pacotes) para a empresa escolhida, criando a base de cadastros dela.
        </p>
        <HelpNote>
          A replicação <strong>não sobrescreve</strong> o que já existe na empresa. Registros
          considerados já existentes são contados e ignorados.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo"
        description="A ordem recomendada para replicar com segurança."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Selecione a empresa de destino">
          É obrigatório. A lista mostra as empresas disponíveis para o seu usuário.
        </HelpItem>
        <HelpItem term="2. Escolha o pacote (opcional)">
          <strong>Todos os cadastros padrão</strong> aplica o catálogo completo. Um pacote aplica
          apenas os registros vinculados a ele.
        </HelpItem>
        <HelpItem term="3. Clique em Replicar cadastros">
          O sistema processa tabela por tabela e mostra o resultado logo abaixo.
        </HelpItem>
        <HelpItem term="4. Confira o resultado">
          A tabela mostra quantos registros foram inseridos, quantos já existiam e quantos foram
          ignorados.
        </HelpItem>
        <HelpItem term="5. Veja o que já foi aplicado">
          A lista “Já aplicados nesta empresa” mostra a última aplicação por tabela. Use o botão de
          atualizar (↻) para recarregar.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Resultado da replicação"
        description="Como ler a tabela exibida após replicar."
        icon={<Table2 size={18} />}
        tone="neutral"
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
              <td>Tabela</td>
              <td>Nome do cadastro padrão processado.</td>
            </tr>
            <tr>
              <td>Inseridos</td>
              <td>Registros novos criados na empresa.</td>
            </tr>
            <tr>
              <td>Já existentes</td>
              <td>Registros que a empresa já possuía e não foram duplicados.</td>
            </tr>
            <tr>
              <td>Ignorados</td>
              <td>Registros sem condição de cópia (por exemplo, dependência ausente).</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Regras e permissões"
        description="Pontos de atenção antes de replicar."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="Somente SuperAdmin">
          Esta tela é exclusiva do SuperAdmin. Usuários comuns não conseguem replicar cadastros.
        </HelpItem>
        <HelpItem term="Ordem das dependências">
          O catálogo é aplicado respeitando as dependências (por exemplo, marcas antes de insumos).
          Por isso não é possível escolher a ordem manualmente.
        </HelpItem>
        <HelpItem term="Catálogo é modelo">
          Para alterar o que será replicado, edite os cadastros nas telas de Cadastros Padrões antes
          de replicar.
        </HelpItem>
        <HelpNote>
          <ArrowLeft size={14} className="mr-1 inline" />
          Use o botão <strong>Menu de Cadastros Padrões</strong> no topo para voltar ao menu da
          rotina.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}

export function CadastrosPadraoAjuda() {
  const { pathname } = useLocation();
  const rota = PADRAO_AJUDA_ROTAS[pathname];
  const config = rota?.tabela ? padraoTabelas[rota.tabela] : undefined;

  if (!config) {
    return <AjudaReplicar />;
  }

  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description={config.subtitulo}
        icon={<Tags size={18} />}
      >
        <p>
          Esta tela mantém o catálogo padrão de <strong>{config.titulo}</strong>. O catálogo é um
          modelo: os registros daqui são copiados para as empresas pela tela{' '}
          <strong>Replicar cadastros padrão</strong>.
        </p>
        <HelpNote>
          Alterações nesta tela <strong>não mudam</strong> empresas que já receberam os cadastros.
          Elas valem para as próximas replicações.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Passo a passo do uso"
        description="A ordem mais comum: localizar, cadastrar ou editar e conferir."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="1. Localize um registro">
          Use o campo <strong>Buscar</strong> para filtrar a lista e clique nos títulos das colunas
          para ordenar.
        </HelpItem>
        <HelpItem term="2. Cadastre um novo">
          Clique em <strong>Novo</strong> e preencha os campos obrigatórios (marcados com *).
        </HelpItem>
        <HelpItem term="3. Edite um registro">
          No menu de ações da linha (⋮), escolha <strong>Editar</strong>, altere e salve.
        </HelpItem>
        <HelpItem term="4. Exclua, se necessário">
          No mesmo menu, escolha <strong>Excluir</strong> e confirme. A exclusão é definitiva.
        </HelpItem>
        <HelpItem term="5. Atualize a lista">
          O botão de atualizar (↻) recarrega os dados do servidor.
        </HelpItem>
        <HelpItem term="6. Volte ao menu">
          Use o botão <strong>Menu de Cadastros Padrões</strong> no topo da tela para retornar ao
          menu da rotina.
        </HelpItem>
      </HelpSection>

      {ROTAS_ROTINA_PRODUTO_VENDA.has(pathname) && (
        <ProdutoVendaRotinaAjuda contexto="padrao" />
      )}

      <HelpSection
        title="Campos desta tela"
        description="O que cada campo do cadastro representa."
        icon={<Info size={18} />}
        tone="neutral"
      >
        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Campo</th>
              <th scope="col">Tipo</th>
              <th scope="col">Obrigatório</th>
              <th scope="col">Observação</th>
            </tr>
          </thead>
          <tbody>
            {config.campos.filter((campo) => !campo.somenteTabela).map((campo) => (
              <tr key={campo.name}>
                <td>{campo.label.replace(' *', '')}</td>
                <td>{TIPO_LABEL[campo.tipo] ?? campo.tipo}</td>
                <td>{campo.required ? 'Sim' : '—'}</td>
                <td>
                  {campo.relacao
                    ? 'Escolha um item do cadastro relacionado'
                    : campo.options && campo.options.length > 0
                      ? 'Escolha uma das opções disponíveis'
                      : campo.tipo === 'number'
                        ? 'Valor numérico'
                        : campo.tipo === 'currency'
                          ? 'Valor em reais; digite apenas números'
                          : campo.tipo === 'foto'
                            ? 'Selecione uma imagem; o servidor gera original, exibição e miniatura'
                            : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Regras e permissões"
        description="Detalhes que evitam problemas no cadastro."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="Códigos únicos">
          Evite repetir o código de um registro. Antes de criar, confira na busca se ele já existe.
        </HelpItem>
        <HelpItem term="Registros em uso">
          Se um registro estiver vinculado a outros cadastros padrão, prefira inativá-lo em vez de
          excluir, para não quebrar referências.
        </HelpItem>
        <HelpItem term="Permissões">
          Incluir, editar e excluir dependem das permissões do seu usuário nesta tela.
        </HelpItem>
        <HelpNote>
          A replicação para empresas é exclusiva do SuperAdmin e fica na tela{' '}
          <strong>Replicar cadastros padrão</strong>.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}

export default CadastrosPadraoAjuda;
