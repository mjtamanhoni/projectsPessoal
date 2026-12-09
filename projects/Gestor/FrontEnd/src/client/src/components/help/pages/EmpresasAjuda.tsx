import {
  AlertTriangle,
  Building2,
  ChevronDown,
  Filter,
  KeyRound,
  ListChecks,
  MapPin,
  MoreHorizontal,
  Plus,
  Table2,
  ToggleLeft,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function EmpresasAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É o cadastro das empresas do sistema. Cada empresa tem seus usuários, módulos e dados."
        icon={<Building2 size={18} />}
      >
        <p>
          Aqui você cria e mantém empresas, escolhe quais <strong>módulos</strong> cada uma pode usar, altera o
          status, gera tokens de primeiro acesso e abre as regiões de entrega.
        </p>
        <HelpNote>
          O CNPJ/CPF cadastrado é usado no login para selecionar a empresa. Preencha com cuidado.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Barra de título e filtros"
        description="Controles do topo da tela."
        icon={<Filter size={18} />}
      >
        <HelpItem term="Nova Empresa">
          Abre o popup de cadastro. O botão só aparece com permissão de <strong>Incluir</strong>.
        </HelpItem>
        <HelpItem term="Busca">
          Procura por razão social, fantasia ou CNPJ/CPF. Não há filtro de status nesta tela.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega a lista do servidor.
        </HelpItem>
        <HelpItem term="Imprimir">
          Exporta a lista filtrada para PDF. Os módulos entram quando o painel da empresa já foi carregado.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Tabela de empresas"
        description="Cada linha é uma empresa. Clique nos títulos para ordenar."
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
              <td>Expandir</td>
              <td>Abre o painel “Módulos da Empresa” abaixo da linha.</td>
            </tr>
            <tr>
              <td>Código</td>
              <td>Identificador da empresa. A empresa principal é a de código 1.</td>
            </tr>
            <tr>
              <td>Razão Social / Fantasia</td>
              <td>Dados de identificação da empresa.</td>
            </tr>
            <tr>
              <td>CNPJ/CPF</td>
              <td>Documento usado no login para selecionar a empresa.</td>
            </tr>
            <tr>
              <td>Telefone / Email</td>
              <td>Contato da empresa.</td>
            </tr>
            <tr>
              <td>Status</td>
              <td>
                <strong>Ativa</strong>, <strong>Inativa</strong> ou <strong>Pendente</strong> (aguardando
                primeiro acesso/configuração).
              </td>
            </tr>
            <tr>
              <td>Ações</td>
              <td>Menu (⋮) com as operações disponíveis para a empresa.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Painel Módulos da Empresa"
        description="Abre ao expandir a linha. Define o que a empresa e seus usuários enxergam."
        icon={<ChevronDown size={18} />}
      >
        <HelpItem term="Adicionar">
          Abre o popup <strong>Vincular Módulos</strong> com a lista de módulos para marcar. Exige permissão de
          Incluir.
        </HelpItem>
        <HelpItem term="Lista de módulos">
          Mostra código e nome dos módulos vinculados. O salvamento substitui o conjunto da empresa.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega apenas os módulos daquela empresa.
        </HelpItem>
        <HelpNote>
          Sem módulos vinculados, os usuários da empresa não veem nenhum menu após o login.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Menu de ações da linha"
        description="Abre pelo botão de três pontos (⋮)."
        icon={<MoreHorizontal size={18} />}
      >
        <HelpItem term="Editar">
          Abre o popup com os dados da empresa.
        </HelpItem>
        <HelpItem term="Regiões de entrega">
          Abre o mapa para escolher as cidades atendidas. Empresa sem cidade cadastrada atende todas.
        </HelpItem>
        <HelpItem term="Inativar / Ativar">
          Alterna o status da empresa. Não aparece para a empresa de código 1.
        </HelpItem>
        <HelpItem term="Gerar token">
          Cria o token de primeiro acesso (vale 7 dias e só pode ser usado uma vez). Não aparece para a empresa
          de código 1.
        </HelpItem>
        <HelpItem term="Revogar token">
          Cancela os tokens da empresa. Não aparece para a empresa de código 1.
        </HelpItem>
        <HelpItem term="Excluir">
          Abre a confirmação de exclusão da empresa.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Regras e cuidados"
        description="Pontos que evitam contratempos."
        icon={<ListChecks size={18} />}
        tone="danger"
      >
        <HelpItem term="Empresa principal (código 1)">
          Não mostra as ações de inativar/ativar nem de tokens. Evite excluí-la.
        </HelpItem>
        <HelpItem term="Status">
          Empresa inativa deve perder o acesso. Use Inativar em vez de excluir quando quiser bloquear sem apagar
          dados.
        </HelpItem>
        <HelpItem term="Token e primeiro acesso">
          O token é exibido uma única vez; copie e envie na hora. Para empresa existente, o primeiro acesso usa
          e-mail e senha de um usuário atual.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Excluir a empresa é irreversível e pode afetar usuários e dados. Prefira inativar.
        </HelpNote>
        <HelpNote>
          <KeyRound size={14} className="mr-1 inline" />
          Os detalhes do token estão na ajuda do popup “Token de primeiro acesso”.
        </HelpNote>
        <HelpNote>
          <ToggleLeft size={14} className="mr-1 inline" />
          <MapPin size={14} className="mx-1 inline" />
          As regiões de entrega restringem o atendimento; sem cidades, a empresa atende todas.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
