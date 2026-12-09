import { Filter, Info, ListChecks, Package, Plus, Tags } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function AdicionaisAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Cadastro dos adicionais usados para personalizar produtos."
        icon={<Package size={18} />}
      >
        <p>
          Cada adicional tem nome, descrição, preço e situação ativo. As classificações vinculadas
          ficam na expansão de cada linha.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Localize os adicionais da lista."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Busca">
          Filtra por nome ou descrição.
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
          A seta abre as classificações vinculadas ao adicional.
        </HelpItem>
        <HelpItem term="Código / Nome / Descrição">
          Identificam o adicional.
        </HelpItem>
        <HelpItem term="Preço">
          Valor do adicional formatado em reais.
        </HelpItem>
        <HelpItem term="Ativo">
          Indica se o adicional está ativo (Sim) ou inativo (Não).
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Classificações do adicional"
        description="Tabela mostrada ao expandir a linha."
        icon={<Tags size={18} />}
        tone="neutral"
      >
        <HelpItem term="Cód e Classificação">
          Mostram cada classificação vinculada ao adicional.
        </HelpItem>
        <HelpItem term="Adicionar">
          Abre o popup para vincular uma classificação. Exige permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Remover">
          Editam ou removem o vínculo. Exigem permissão de edição e de exclusão.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega as classificações daquele adicional.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações da tela"
        description="O que dá para fazer no topo e nas linhas."
        icon={<Plus size={18} />}
      >
        <HelpItem term="Novo Adicional">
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
          As classificações só aparecem depois de expandir o adicional e carregar os vínculos.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
