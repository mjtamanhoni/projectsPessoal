import {
  AlertTriangle,
  ListChecks,
  Save,
  Tags,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function MarcaFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra uma nova marca ou altera uma marca existente. Campos com asterisco (*) são obrigatórios."
        icon={<Tags size={18} />}
      >
        <p>
          O popup abre pelo botão <strong>Nova Marca</strong> ou pela ação <strong>Editar</strong> na tabela.
          Na edição, o nome e o status já vêm preenchidos.
        </p>
        <HelpNote>
          O código da marca é gerado automaticamente pelo sistema. Você não precisa digitá-lo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Campos do formulário"
        description="O que cada campo pede."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Nome *">
          Nome da marca. É o nome exibido na lista e nas seleções de produto/insumo.
        </HelpItem>
        <HelpItem term="Ativo">
          Quando marcado, a marca fica disponível para uso nas seleções. Desmarcado, ela fica inativa e some
          das listas do dia a dia, sem apagar o cadastro.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou cancelar o cadastro."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava a marca. Em um cadastro novo, a lista é recarregada e a mensagem de sucesso aparece. Em uma
          edição, o popup fecha com a confirmação.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem salvar. Alterações feitas na edição são descartadas.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Fecha como Cancelar. O botão de ajuda (?) no cabeçalho abre esta explicação.
        </HelpItem>
        <HelpItem term="Validações">
          O nome é obrigatório. O sistema não salva uma marca sem nome.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Prefira inativar uma marca em vez de excluí-la quando ela já tiver sido usada em produtos ou
          insumos.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
