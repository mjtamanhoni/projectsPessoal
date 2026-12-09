import { Filter, Info, ListChecks, Plus, Wrench } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ServicosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Cadastro dos serviços usados nas horas trabalhadas e nos abatimentos."
        icon={<Wrench size={18} />}
      >
        <p>
          Cada serviço define um nome, um valor por hora e uma carga horária mínima. Esses dados são
          reaproveitados nos lançamentos de horas.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Localize os serviços da lista."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Busca">
          Filtra pelo nome do serviço.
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
        <HelpItem term="Código / Nome">
          Identificam o serviço.
        </HelpItem>
        <HelpItem term="Valor/Hora">
          Valor cobrado por hora do serviço.
        </HelpItem>
        <HelpItem term="Horas Mín.">
          Carga horária mínima de referência, usada para comparar o saldo em Horas Trabalhadas quando
          esse serviço é filtrado.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações"
        description="O que dá para fazer na tela."
        icon={<Plus size={18} />}
        tone="neutral"
      >
        <HelpItem term="Novo Serviço">
          Abre o cadastro. Exige permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Ficam no menu da linha. Editar abre o mesmo cadastro já preenchido.
        </HelpItem>
        <HelpItem term="Imprimir e Atualizar">
          Imprimir gera a lista filtrada; Atualizar recarrega os dados do servidor.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O valor/hora do serviço é sugerido automaticamente ao lançar horas trabalhadas ou abatimentos.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
