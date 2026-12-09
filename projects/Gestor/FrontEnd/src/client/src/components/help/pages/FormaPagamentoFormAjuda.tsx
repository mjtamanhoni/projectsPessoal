import {
  AlertTriangle,
  CreditCard,
  ListChecks,
  Save,
  Tag,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function FormaPagamentoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra uma nova forma de pagamento ou altera uma forma existente. Campos com asterisco (*) são obrigatórios."
        icon={<CreditCard size={18} />}
      >
        <p>
          O popup abre pelo botão <strong>Nova Forma</strong> ou pela ação <strong>Editar</strong> na tabela.
          Na edição, os dados salvos já vêm preenchidos.
        </p>
        <HelpNote>
          O código da forma é gerado automaticamente pelo sistema. Você não precisa digitá-lo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Campos do formulário"
        description="O que cada campo pede."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Descricao *">
          Nome da forma de pagamento, como aparecerá nas vendas e encomendas. Ex.: “PIX”, “Cartão Crédito
          Loja”.
        </HelpItem>
        <HelpItem term="Classificacao">
          Tipo do meio de pagamento. As opções são: Dinheiro, Cartão de Crédito, Cartão de Débito, PIX,
          Boleto, Transferência, Cheque e Outros. O padrão é “Outros”.
        </HelpItem>
        <HelpItem term="Ativo">
          Quando marcado, a forma fica disponível nas seleções. Desmarcado, ela fica inativa e some das listas
          do dia a dia, sem apagar o cadastro.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou cancelar o cadastro."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava a forma de pagamento. Em um cadastro novo, a lista é recarregada e a mensagem de sucesso
          aparece. Em uma edição, o popup fecha com a confirmação.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem salvar. Alterações feitas na edição são descartadas.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Fecha como Cancelar. O botão de ajuda (?) no cabeçalho abre esta explicação.
        </HelpItem>
        <HelpItem term="Validações">
          A descrição é obrigatória. O sistema não salva uma forma sem descrição.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Depois de criar a forma, associe as condições de pagamento no painel da linha (Gerenciar Condições).
        </HelpNote>
        <Tag size={14} className="mr-1 inline" />
        <span className="text-sm">
          Dica: escolha a classificação correta para que os relatórios financeiros fiquem consistentes.
        </span>
      </HelpSection>
    </HelpContent>
  );
}
