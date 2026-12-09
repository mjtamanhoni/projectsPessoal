import { ListChecks, Save, Tag, Wallet } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function LancamentoAutomaticoConfigFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita uma regra de lançamento automático no financeiro."
        icon={<Wallet size={18} />}
      >
        <p>
          O título mostra <strong>Nova Configuração</strong> ou <strong>Editar Configuração</strong>. Ao salvar, a
          regra passa a ser considerada na criação automática de contas a pagar e a receber.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Os campos marcados com * são obrigatórios."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Tipo de Origem *">
          Evento que dispara a regra: venda de produto fabricado, compra de insumo ou serviço prestado.
        </HelpItem>
        <HelpItem term="Tipo de Lançamento *">
          Define se o lançamento vai para <strong>Contas a Receber</strong> ou <strong>Contas a Pagar</strong>.
        </HelpItem>
        <HelpItem term="Categoria *">
          Categoria financeira do lançamento. A lista é filtrada pelo tipo escolhido: categorias de contas a
          receber ou de contas a pagar.
        </HelpItem>
        <HelpItem term="Dias para Vencimento">
          Prazo em dias para o vencimento. O padrão é 30.
        </HelpItem>
        <HelpItem term="Template de Descrição">
          Texto da descrição do lançamento gerado. Aceita as variáveis <code>{'{nome}'}</code>,{' '}
          <code>{'{quantidade}'}</code> e <code>{'{cliente}'}</code>.
        </HelpItem>
        <HelpItem term="Ativo">
          Desmarcado, a regra fica salva mas não é aplicada.
        </HelpItem>
        <HelpNote>
          <Tag size={14} className="mr-1 inline" />
          A categoria é obrigatória. Se a lista estiver vazia, cadastre categorias de contas a pagar/receber
          antes.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Como preencher sem errar"
        description="Ordem recomendada."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="1. Escolha origem e tipo">
          Primeiro defina o evento e se o lançamento é a pagar ou a receber.
        </HelpItem>
        <HelpItem term="2. Escolha a categoria">
          Depois abra o seletor de categoria; ele já mostra as opções do tipo escolhido.
        </HelpItem>
        <HelpItem term="3. Ajuste prazo e descrição">
          Informe os dias de vencimento e, se quiser, o template com as variáveis.
        </HelpItem>
        <HelpItem term="4. Salve">
          <strong>Salvar</strong> grava a regra. <strong>Cancelar</strong> fecha sem alterar.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
