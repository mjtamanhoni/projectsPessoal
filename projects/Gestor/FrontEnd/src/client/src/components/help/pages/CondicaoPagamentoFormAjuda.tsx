import {
  AlertTriangle,
  CalendarClock,
  ListChecks,
  Save,
  Wallet,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function CondicaoPagamentoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra uma nova condição de pagamento ou altera uma condição existente. Campos com asterisco (*) são obrigatórios."
        icon={<Wallet size={18} />}
      >
        <p>
          O popup abre pelo botão <strong>Nova Condicao</strong> ou pela ação <strong>Editar</strong> na
          tabela. Na edição, os dados salvos já vêm preenchidos.
        </p>
        <HelpNote>
          O código da condição é gerado automaticamente pelo sistema. Você não precisa digitá-lo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Campos do formulário"
        description="O que cada campo pede."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Descricao *">
          Nome da condição, como aparecerá nas vendas e encomendas. Ex.: “À vista”, “3x sem juros”.
        </HelpItem>
        <HelpItem term="A Vista">
          Quando marcado, define pagamento no próprio dia. O sistema zera parcelas, prazos e parcelamento fixo
          e desabilita esses campos.
        </HelpItem>
        <HelpItem term="Qtd. Parcelas *">
          Quantidade de parcelas. Fica desabilitado quando a condição é à vista.
        </HelpItem>
        <HelpItem term="1o. Vencimento (dias)">
          Quantos dias após a venda vence a primeira parcela. Também desabilitado em “à vista”.
        </HelpItem>
        <HelpItem term="Intervalo (dias)">
          Dias entre uma parcela e a seguinte. O padrão é 30. Desabilitado em “à vista”.
        </HelpItem>
        <HelpItem term="Parcelamento fixo">
          Quando marcado, permite definir um dia fixo de vencimento no mês, em vez de contar dias corridos.
        </HelpItem>
        <HelpItem term="Dia vencimento (1-31)">
          Aparece somente quando “Parcelamento fixo” está marcado e a condição não é à vista. Define o dia do
          mês em que as parcelas vencem.
        </HelpItem>
        <HelpItem term="Ativo">
          Quando marcado, a condição fica disponível para associação às formas de pagamento. Desmarcado, fica
          inativa.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou cancelar o cadastro."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava a condição. Em um cadastro novo, a lista é recarregada e a mensagem de sucesso aparece. Em uma
          edição, o popup fecha com a confirmação.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem salvar. Alterações feitas na edição são descartadas.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Fecha como Cancelar. O botão de ajuda (?) no cabeçalho abre esta explicação.
        </HelpItem>
        <HelpItem term="Validações">
          A descrição e a quantidade de parcelas são obrigatórias (exceto em “à vista”, em que a quantidade é
          ajustada para 1 automaticamente).
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Os prazos informados aqui alimentam os vencimentos dos títulos a receber. Confira antes de salvar.
        </HelpNote>
        <CalendarClock size={14} className="mr-1 inline" />
        <span className="text-sm">
          Dica: para “3x 30/60/90”, use 3 parcelas, 1º vencimento em 30 dias e intervalo de 30 dias.
        </span>
      </HelpSection>
    </HelpContent>
  );
}
