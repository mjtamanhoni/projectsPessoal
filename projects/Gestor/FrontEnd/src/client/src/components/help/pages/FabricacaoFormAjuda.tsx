import { Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function FabricacaoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita uma fabricação. Campos com asterisco (*) são obrigatórios."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Nova Fabricação</strong> ou pela ação <strong>Editar</strong>. No modo
          de edição, os campos já vêm preenchidos com os dados do registro.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados da fabricação."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Produto *">
          Produto fabricado, escolhido na seleção de produtos.
        </HelpItem>
        <HelpItem term="Quantidade Produzida *">
          Quantidade produzida, deve ser maior que zero. Aceita casas decimais.
        </HelpItem>
        <HelpItem term="Data da Fabricação *">
          Data da fabricação. No cadastro novo vem com a data atual.
        </HelpItem>
        <HelpItem term="Observação">
          Texto livre com até 500 caracteres.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava a fabricação. A lista é recarregada.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O salvamento é bloqueado quando o produto ou a data estão ausentes, quando a quantidade não
          é maior que zero ou quando a observação passa de 500 caracteres.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
