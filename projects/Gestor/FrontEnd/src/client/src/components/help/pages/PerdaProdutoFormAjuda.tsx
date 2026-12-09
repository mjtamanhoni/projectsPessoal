import { Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function PerdaProdutoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita uma perda de produto fabricado."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Nova Perda</strong> ou pela ação <strong>Editar</strong>. No modo de
          edição, os campos já vêm preenchidos com os dados da perda.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados da perda. Campos com asterisco (*) são obrigatórios."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Produto *">
          Produto fabricado perdido, escolhido pelo popup de seleção.
        </HelpItem>
        <HelpItem term="Quantidade *">
          Quantidade perdida. Aceita casas decimais e deve ser maior que zero.
        </HelpItem>
        <HelpItem term="Data da Perda *">
          Data em que a perda ocorreu. É obrigatória.
        </HelpItem>
        <HelpItem term="Motivo">
          Texto livre opcional, com limite de 500 caracteres.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava a perda, fecha o popup e atualiza a lista.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar. O mesmo vale para o X ou para clicar fora do popup.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Enquanto o envio está em andamento, o botão mostra “Salvando...” e fica desabilitado.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
