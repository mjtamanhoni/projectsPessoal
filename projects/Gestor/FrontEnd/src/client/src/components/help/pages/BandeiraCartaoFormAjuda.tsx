import {
  AlertTriangle,
  CreditCard,
  Image,
  ListChecks,
  Save,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function BandeiraCartaoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra uma nova bandeira de cartão ou altera uma bandeira existente. Campos com asterisco (*) são obrigatórios."
        icon={<CreditCard size={18} />}
      >
        <p>
          O popup abre pelo botão <strong>Nova Bandeira</strong> ou pela ação <strong>Editar</strong> na
          tabela. Na edição, os dados salvos já vêm preenchidos.
        </p>
        <HelpNote>
          O código da bandeira é gerado automaticamente pelo sistema. Você não precisa digitá-lo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Campos do formulário"
        description="O que cada campo pede."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Nome *">
          Nome da bandeira (por exemplo, a marca do cartão). É o nome exibido nas seleções de pagamento.
        </HelpItem>
        <HelpItem term="Imagem">
          Opcional. Selecione um arquivo de imagem do computador. O sistema cria uma pré-visualização.
        </HelpItem>
        <HelpItem term="Remover (imagem)">
          Apaga a imagem escolhida antes de salvar e limpa a pré-visualização.
        </HelpItem>
        <HelpItem term="Status">
          <strong>Ativo</strong> deixa a bandeira disponível nos pagamentos; <strong>Inativo</strong> a
          esconde das seleções sem apagar o cadastro.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou cancelar o cadastro."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava a bandeira. Em um cadastro novo, a lista é recarregada e a mensagem de sucesso aparece. Em uma
          edição, o popup fecha com a confirmação.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem salvar. Alterações feitas na edição são descartadas.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Fecha como Cancelar. O botão de ajuda (?) no cabeçalho abre esta explicação.
        </HelpItem>
        <HelpItem term="Validações">
          O nome é obrigatório. A imagem é opcional e pode ser removida a qualquer momento antes de salvar.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Use imagens pequenas e nítidas: elas aparecem como miniatura na tabela e nas seleções.
        </HelpNote>
        <Image size={14} className="mr-1 inline" />
        <span className="text-sm">
          Dica: prefira inativar uma bandeira que já foi usada em pagamentos, em vez de excluí-la.
        </span>
      </HelpSection>
    </HelpContent>
  );
}
