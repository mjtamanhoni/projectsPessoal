import { AlertTriangle, ListChecks, Save, Split } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function TituloPagarFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um título a pagar. Campos com asterisco (*) são obrigatórios."
        icon={<Split size={18} />}
      >
        <p>
          Abre pelo botão <strong>Novo Título</strong> ou pela ação <strong>Editar</strong>. O parcelamento
          aparece apenas no cadastro de um título novo.
        </p>
      </HelpSection>

      <HelpSection
        title="Dados do título"
        description="Informações principais."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Credor *">
          Nome de quem vai receber o pagamento.
        </HelpItem>
        <HelpItem term="Descrição">
          Texto complementar sobre o título.
        </HelpItem>
        <HelpItem term="Nº Documento">
          Identificação do documento (nota, boleto etc.). Opcional.
        </HelpItem>
        <HelpItem term="Valor Total *">
          Valor do título. No parcelamento, é o valor base das parcelas.
        </HelpItem>
        <HelpItem term="Data de Emissão *">
          Data de emissão do título.
        </HelpItem>
        <HelpItem term="Data de Vencimento *">
          Vencimento da primeira parcela. Deve ser igual ou posterior à emissão.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Parcelamento"
        description="Disponível apenas para título novo."
        icon={<Split size={18} />}
        tone="neutral"
      >
        <HelpItem term="Quantidade de parcelas">
          Número de parcelas (mínimo 1). Cada parcela vira um título separado, com vencimentos mensais.
        </HelpItem>
        <HelpItem term="Dividir o valor">
          Reparte o valor total entre as parcelas; a diferença de centavos vai para a última.
        </HelpItem>
        <HelpItem term="Repetir o valor">
          Cria cada parcela com o valor total informado (total geral cresce conforme a quantidade).
        </HelpItem>
        <HelpItem term="Vencimentos">
          Mostra uma prévia das primeiras datas e valores antes de salvar.
        </HelpItem>
        <HelpNote>
          Em edição não há parcelamento: o título existente é salvo isoladamente. A parcela atual é indicada
          na tela.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava o título (ou as parcelas). A lista é recarregada.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar.
        </HelpItem>
        <HelpItem term="Validações">
          Credor, valor, emissão e vencimento são obrigatórios. O vencimento não pode ser anterior à emissão.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Confira o credor e o valor: eles aparecem nos relatórios e nos pagamentos.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
