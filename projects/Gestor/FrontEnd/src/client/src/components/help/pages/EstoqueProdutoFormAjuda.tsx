import { Info, ListChecks, Save } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EstoqueProdutoFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita um movimento de estoque de produto fabricado."
        icon={<Save size={18} />}
      >
        <p>
          Abre pelo botão <strong>Novo Movimento</strong> ou pela ação <strong>Editar</strong>. No modo
          de edição, os campos já vêm preenchidos.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do movimento. Campos com asterisco (*) são obrigatórios."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Produto *">
          Produto fabricado do movimento, escolhido pelo popup de seleção.
        </HelpItem>
        <HelpItem term="Quantidade *">
          Quantidade do produto. Aceita vírgula ou ponto e não pode ser negativa. É exibida com as casas
          decimais configuradas.
        </HelpItem>
        <HelpItem term="Data da Atualização *">
          Data do movimento. No cadastro novo, já vem preenchida com a data atual.
        </HelpItem>
        <HelpItem term="Observação">
          Texto livre opcional, com limite de 500 caracteres.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
      >
        <HelpItem term="Salvar">
          Grava o movimento, fecha o popup e recarrega a lista.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar. Na edição, as alterações são descartadas.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          A quantidade aceita apenas dígitos, vírgula, ponto e sinal de menos.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
