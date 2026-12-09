import { Coins, Info, ListChecks } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function FabricacaoCustoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um custo adicional de uma fabricação."
        icon={<Coins size={18} />}
      >
        <p>
          Abre pelo botão <strong>Adicionar</strong> ou pela ação de editar dentro dos custos
          adicionais da fabricação. Cada custo fica vinculado à fabricação aberta.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do custo adicional."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Tipo de Custo *">
          Tipo do custo adicional. A seleção lista apenas os tipos ativos.
        </HelpItem>
        <HelpItem term="Valor (R$) *">
          Valor do custo no formato de moeda, deve ser maior que zero.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e efeitos"
        description="Como concluir ou cancelar."
        icon={<Coins size={18} />}
      >
        <HelpItem term="Salvar">
          Grava o custo, recarrega os custos da fabricação e atualiza a lista de fabricações.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          No modo de edição, os campos de tipo e valor já vêm preenchidos.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
