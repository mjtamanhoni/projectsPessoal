import { DollarSign, Filter, Info, ListChecks, Plus, TrendingDown } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function AbatimentosAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Registra os abatimentos que descontam horas e valores do saldo."
        icon={<TrendingDown size={18} />}
      >
        <p>
          Cada abatimento pertence a um usuário, cliente e serviço, tem uma data, um valor em reais e
          um valor por hora. As horas equivalentes são calculadas automaticamente.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtro e indicadores"
        description="Resumo do que está na lista."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Filtro por Usuário">
          Fica no topo. Sem seleção, considera todos os usuários.
        </HelpItem>
        <HelpItem term="Total Abatido (R$)">
          Soma dos valores dos abatimentos exibidos.
        </HelpItem>
        <HelpItem term="Total Horas Abatidas">
          Soma das horas equivalentes dos abatimentos exibidos.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Lista"
        description="Colunas exibidas."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Código, Usuário, Cliente, Serviço">
          Identificam o abatimento.
        </HelpItem>
        <HelpItem term="Data">
          Data do abatimento.
        </HelpItem>
        <HelpItem term="Valor e Valor/Hora">
          Valor abatido em reais e a taxa usada no cálculo.
        </HelpItem>
        <HelpItem term="Horas">
          Horas equivalentes, no formato de tempo (HH:MM:SS).
        </HelpItem>
        <HelpItem term="Observações">
          Anotação livre do lançamento.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações"
        description="O que dá para fazer na tela."
        icon={<Plus size={18} />}
        tone="neutral"
      >
        <HelpItem term="Novo Abatimento">
          Abre o cadastro. Exige permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Ficam no menu da linha. Editar abre o cadastro preenchido.
        </HelpItem>
        <HelpItem term="Imprimir e Atualizar">
          Imprimir gera a lista exibida; Atualizar recarrega os dados do servidor.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          <DollarSign size={14} className="mx-1 inline" />
          Os abatimentos reduzem o total abatido e o saldo final nas telas de Horas e no Dashboard Horas.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
