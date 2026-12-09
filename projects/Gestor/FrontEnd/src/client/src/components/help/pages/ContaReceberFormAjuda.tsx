import { AlertTriangle, ListChecks, Save, UserPlus } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ContaReceberFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita uma conta a receber. Campos com asterisco (*) são obrigatórios."
        icon={<UserPlus size={18} />}
      >
        <p>
          Abre pelo botão <strong>Nova Conta</strong> ou pela ação <strong>Editar</strong>. No modo de
          edição, os campos já vêm preenchidos.
        </p>
        <HelpNote>
          O parcelamento aparece apenas no cadastro de uma conta nova. Em edição, a conta é salva como um
          único lançamento.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Dados da conta"
        description="Informações principais do lançamento."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Descrição *">
          Texto que identifica a conta. Aparece na lista e nos relatórios.
        </HelpItem>
        <HelpItem term="Valor *">
          Valor da conta. No parcelamento, é o valor total a ser dividido.
        </HelpItem>
        <HelpItem term="Data de Vencimento *">
          Data de vencimento da conta (ou da primeira parcela).
        </HelpItem>
        <HelpItem term="Cliente *">
          Cliente que deve pagar. Escolhido na lista de clientes.
        </HelpItem>
        <HelpItem term="Categoria">
          Categoria de recebimento. Opcional, ajuda no agrupamento dos relatórios.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Gerar Parcelas"
        description="Seção opcional, disponível apenas para conta nova."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Quantidade de Parcelas">
          Número de parcelas (mínimo 2). Cada parcela vira uma conta separada.
        </HelpItem>
        <HelpItem term="Tipo de Vencimento">
          <strong>Dia Fixo</strong> mantém o mesmo dia do mês nas parcelas seguintes;{' '}
          <strong>Intervalo de Dias</strong> soma um número fixo de dias entre vencimentos.
        </HelpItem>
        <HelpItem term="Tipo de Parcela">
          <strong>Dividir Valor Total</strong> reparte o valor entre as parcelas;{' '}
          <strong>Mesmo Valor por Parcela</strong> repete o valor informado em cada parcela.
        </HelpItem>
        <HelpItem term="Pré-visualização">
          Mostra as primeiras parcelas com data e valor antes de salvar.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava a conta (ou as parcelas). A lista é recarregada.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar. Alterações da edição são descartadas.
        </HelpItem>
        <HelpItem term="Validações">
          Descrição, valor, vencimento e cliente são obrigatórios. O sistema não salva até corrigir.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Confira cliente e valor antes de salvar; esses dados aparecem nos relatórios e na baixa.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
