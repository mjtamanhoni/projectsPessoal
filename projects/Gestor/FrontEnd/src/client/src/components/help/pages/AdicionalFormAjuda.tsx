import { Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function AdicionalFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um adicional. Campos com asterisco (*) são obrigatórios."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Novo Adicional</strong> ou pela ação <strong>Editar</strong>. No
          modo de edição, os campos já vêm preenchidos.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do adicional."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Nome *">
          Nome do adicional. Aparece nas listas e nas personalizações.
        </HelpItem>
        <HelpItem term="Descrição">
          Texto livre para detalhar o adicional. Máximo de 500 caracteres.
        </HelpItem>
        <HelpItem term="Preço (R$) *">
          Valor do adicional em reais. Deve ser maior ou igual a zero.
        </HelpItem>
        <HelpItem term="Ativo">
          Marcado por padrão. Desmarcado, o adicional fica inativo.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava o adicional. A lista é recarregada.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar. Alterações da edição são descartadas.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O nome é obrigatório e o preço não pode ser negativo.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
