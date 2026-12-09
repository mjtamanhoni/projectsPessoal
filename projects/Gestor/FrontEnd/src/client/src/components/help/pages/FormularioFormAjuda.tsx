import { FileText, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function FormularioFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita o nome de um formulário (tela)."
        icon={<FileText size={18} />}
      >
        <p>
          O título mostra <strong>Novo Formulário</strong> ou <strong>Editar Formulário</strong>. O nome é a
          chave que liga o cadastro às telas, ao menu e às permissões.
        </p>
      </HelpSection>

      <HelpSection
        title="Campo"
        description="Há apenas um campo obrigatório."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Nome *">
          Nome da tela. Use exatamente o nome usado no sistema (por exemplo, Clientes, Contas a Pagar,
          Relatório Financeiro).
        </HelpItem>
        <HelpNote>
          Nomes com acento ou grafia diferente podem impedir que o formulário apareça corretamente no menu. Em
          caso de dúvida, copie o nome de um formulário existente.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Salvar ou cancelar"
        description="O que cada botão faz."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava o formulário e volta para a lista.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem criar ou alterar.
        </HelpItem>
        <HelpItem term="Depois de salvar">
          Vincule o formulário a módulos e usuários e configure as permissões.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
