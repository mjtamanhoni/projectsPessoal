import { Info, RotateCcw } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function InsumosRecalcularAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Recalcula o estoque e o custo médio dos insumos."
        icon={<RotateCcw size={18} />}
      >
        <p>
          O recálculo usa as compras, produções e perdas para atualizar o estoque e calcula o custo
          médio com base nos itens das compras.
        </p>
      </HelpSection>

      <HelpSection
        title="Escolha do alcance"
        description="Todos os insumos ou apenas um."
        icon={<RotateCcw size={18} />}
        tone="neutral"
      >
        <HelpItem term="Recalcular Todos">
          Recalcula todos os insumos de uma vez.
        </HelpItem>
        <HelpItem term="Selecionar Insumo">
          Permite escolher um único insumo, com nome e marca.
        </HelpItem>
        <HelpItem term="Recalcular Selecionado">
          Recalcula apenas o insumo escolhido. Fica indisponível sem seleção.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Efeitos"
        description="O que acontece após recalcular."
        icon={<Info size={18} />}
      >
        <p>
          Ao concluir, um aviso informa a quantidade de insumos processados e a lista é recarregada.
          O popup fecha automaticamente.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Enquanto o recálculo está em andamento, os botões ficam desabilitados.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
