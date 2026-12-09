import { Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function InsumoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um insumo. Campos com asterisco (*) são obrigatórios."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Novo Insumo</strong> ou pela ação <strong>Editar</strong>. No modo
          de edição, os campos já vêm preenchidos.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do insumo."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Nome *">
          Nome do insumo, até 200 caracteres.
        </HelpItem>
        <HelpItem term="Unidade de Medida *">
          Escolha entre kg, L, un, g ou ml. É obrigatória.
        </HelpItem>
        <HelpItem term="Custo Medio">
          Valor numérico opcional, com até seis casas decimais.
        </HelpItem>
        <HelpItem term="Fornecedor / Marca">
          Seleções opcionais de fornecedor e de marca.
        </HelpItem>
        <HelpItem term="Ativo">
          Marca se o insumo está ativo. Vem marcado por padrão.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava o insumo. A lista é recarregada.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Nome e unidade de medida precisam estar preenchidos para salvar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
