import { Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function UsoConsumoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um registro de uso e consumo."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Novo Uso</strong> ou pela ação <strong>Editar</strong>. No modo de
          edição, os campos já vêm preenchidos com os dados do registro.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do registro. Campos com asterisco (*) são obrigatórios."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Produto *">
          Produto fabricado vinculado ao registro, escolhido pelo popup de seleção.
        </HelpItem>
        <HelpItem term="Quantidade *">
          Quantidade usada ou consumida. Aceita casas decimais e deve ser maior que zero.
        </HelpItem>
        <HelpItem term="Data do Uso *">
          Data do uso. É obrigatória.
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
          Grava o registro, fecha o popup e atualiza a lista.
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
