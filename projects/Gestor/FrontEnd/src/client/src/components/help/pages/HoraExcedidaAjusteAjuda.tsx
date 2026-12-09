import { AlertTriangle, Info, ListChecks, Save, Timer } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function HoraExcedidaAjusteAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Lança ou altera um ajuste manual de horas excedidas. Campos com asterisco (*) são obrigatórios."
        icon={<Timer size={18} />}
      >
        <p>
          Abre pelo botão <strong>Ajustar</strong> ou pela ação <strong>Editar</strong>. O ajuste é
          somado ao saldo acumulado calculado automaticamente a partir da competência informada.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados do ajuste."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Usuário *">
          Usuário do ajuste.
        </HelpItem>
        <HelpItem term="Cliente *">
          Cliente do ajuste.
        </HelpItem>
        <HelpItem term="Serviço *">
          Serviço do ajuste.
        </HelpItem>
        <HelpItem term="Competência *">
          Mês e ano a partir dos quais o ajuste passa a valer.
        </HelpItem>
        <HelpItem term="Ajuste de horas *">
          Horas a somar ou subtrair, com máscara de tempo. Pode ser positivo ou negativo.
        </HelpItem>
        <HelpItem term="Observações">
          Motivo ou anotação do ajuste.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Como preencher as horas"
        description="A máscara completa da direita para a esquerda."
        icon={<Timer size={18} />}
        tone="neutral"
      >
        <HelpItem term="Exemplo simples">
          Digitar 0 vira 0:10, depois 01:00:09, e assim por diante.
        </HelpItem>
        <HelpItem term="Horas acima de 24">
          Aceita mais de 24 horas, por exemplo 33:45:15.
        </HelpItem>
        <HelpItem term="Valores negativos">
          Para subtrair horas, comece com sinal de menos, por exemplo -02:00:00.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Modo de edição e validações"
        description="O que fica travado."
        icon={<Save size={18} />}
      >
        <HelpItem term="Editando">
          Usuário, cliente, serviço e competência ficam desabilitados; só o ajuste e as observações
          podem ser alterados.
        </HelpItem>
        <HelpItem term="Salvar">
          Grava o ajuste e recarrega o acumulado.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          <Info size={14} className="mx-1 inline" />
          Use o ajuste apenas para corrigir diferenças; o saldo normal vem das horas trabalhadas e
          abatidas.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
