import { Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ProdutoClassificacaoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita uma classificação de produto. Campos com asterisco (*) são obrigatórios."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Nova Classificação</strong> ou pela ação <strong>Editar</strong>.
          No modo de edição, os campos já vêm preenchidos.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados da classificação."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Nome *">
          Nome da classificação, até 100 caracteres.
        </HelpItem>
        <HelpItem term="Ativo">
          Marca se a classificação está ativa. Vem marcada por padrão.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava a classificação. Durante o envio, o botão mostra Salvando... e fica desabilitado.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O nome é obrigatório para salvar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
