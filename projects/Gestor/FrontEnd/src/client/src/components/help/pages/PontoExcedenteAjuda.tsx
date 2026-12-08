import {
  AlertTriangle,
  CalendarDays,
  Clock,
  Info,
  Pencil,
  Save,
  ShieldCheck,
  Timer,
  User,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function PontoExcedenteAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="É aqui que você lança ou edita o ajuste manual de horas excedidas de um colaborador em um serviço."
        icon={<Clock size={18} />}
      >
        <p>
          O popup abre pelo botão <strong>Lançar Horas</strong> ou pelo menu <strong>Editar</strong> de uma linha da
          tabela. No modo <strong>Lançar</strong>, ele começa vazio e usa o mês atual. No modo <strong>Editar</strong>,
          carrega o ajuste que já existe e permite alterar apenas as horas e as observações.
        </p>
        <HelpNote>
          O valor lançado aqui é <strong>somado</strong> ao excedente calculado pelas marcações. Ele não substitui o
          cálculo automático e não cria uma nova batida de ponto.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Campos do formulário"
        description="Os campos com asterisco (*) são obrigatórios. No modo Editar, alguns ficam bloqueados."
        icon={<User size={18} />}
      >
        <HelpItem term="Usuário *">
          Colaborador dono do ajuste. No modo Editar, este campo fica bloqueado: para trocar o colaborador, cancele e
          lance um novo ajuste.
        </HelpItem>
        <HelpItem term="Cliente *">
          Cliente para quem o serviço foi prestado. Também fica bloqueado no modo Editar.
        </HelpItem>
        <HelpItem term="Serviço *">
          Serviço executado. É dele que vêm a base mensal e o valor/hora usados no cálculo. Também fica bloqueado no
          modo Editar.
        </HelpItem>
        <HelpItem term="Competência *">
          Mês/ano do ajuste. No modo Editar, fica bloqueado. Para lançar em outro mês, cancele e crie um novo ajuste.
        </HelpItem>
        <HelpItem term="Horas excedidas *">
          Quantidade de horas extras manuais. Use o formato <strong>HH:MM:SS</strong> (por exemplo,{' '}
          <span className="font-mono">02:30:00</span>). O campo aceita até quatro dígitos de horas e pode passar de
          24 horas, como <span className="font-mono">33:45:15</span>.
        </HelpItem>
        <HelpItem term="Observações">
          Campo livre, opcional, para registrar o motivo do ajuste (por exemplo, “hora extra autorizada pelo
          cliente”). O texto aparece na coluna Observações da tabela. O limite é de 500 caracteres.
        </HelpItem>
        <HelpNote>
          Minutos e segundos precisam ser menores que 60. O sistema não aceita valor negativo nesta tela. Se você
          salvar <span className="font-mono">00:00:00</span>, o ajuste manual é zerado.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Modo Lançar x Modo Editar"
        description="A diferença principal é o que pode ser alterado."
        icon={<Pencil size={18} />}
        tone="neutral"
      >
        <HelpItem term="Lançar Horas Excedidas">
          Abre com usuário, cliente, serviço e competência vazios (ou com os valores escolhidos) e horas em{' '}
          <span className="font-mono">00:00:00</span>. Preencha a combinação e o total de horas.
        </HelpItem>
        <HelpItem term="Editar Horas Excedidas">
          Carrega o ajuste existente. Usuário, cliente, serviço e competência ficam bloqueados; você altera somente as
          horas e as observações.
        </HelpItem>
        <HelpNote>
          O sistema guarda uma linha por combinação de usuário + cliente + serviço + mês. Salvar novamente para a
          mesma combinação atualiza o valor, não cria uma segunda linha.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Formato e limites das horas"
        description="Como preencher o campo de horas sem erro."
        icon={<Timer size={18} />}
      >
        <HelpItem term="Formato">
          <span className="font-mono">HH:MM:SS</span> ou <span className="font-mono">HH:MM</span>. Exemplos válidos:
          <span className="font-mono"> 01:30:00</span>, <span className="font-mono">08:45</span> e{' '}
          <span className="font-mono">33:45:15</span>.
        </HelpItem>
        <HelpItem term="Acima de 24 horas">
          Pode lançar totais maiores que um dia. O campo não é um relógio; ele representa a soma de horas extras do
          período.
        </HelpItem>
        <HelpItem term="Minutos e segundos">
          Precisam estar entre 00 e 59. Se digitar <span className="font-mono">01:75:00</span>, o formulário mostra
          erro e não salva.
        </HelpItem>
        <HelpItem term="Negativo">
          Não é permitido. Para reduzir o excedente, remova ou diminua o ajuste manual existente. O cálculo
          automático não é alterado por este campo.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou desistir do lançamento."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Cancelar">
          Fecha o popup sem salvar. Se estava editando, as alterações são descartadas.
        </HelpItem>
        <HelpItem term="Salvar">
          Grava o ajuste. O popup fecha, a tela é recalculada e uma mensagem de sucesso aparece. O total do mês e o
          valor excedente são atualizados.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Fecha o popup como o Cancelar. O botão de ajuda (?) ao lado do X abre esta explicação.
        </HelpItem>
        <HelpItem term="Erros de validação">
          Se faltar um campo obrigatório ou o formato das horas estiver inválido, a mensagem aparece em vermelho
          abaixo do campo e o salvamento é bloqueado até a correção.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Salvar <span className="font-mono">00:00:00</span> remove o efeito do ajuste manual, mas não apaga a linha
          da tabela nem o cálculo automático. Para uma remoção explícita, use a opção <strong>Excluir</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="O que acontece depois de salvar"
        description="O ajuste entra no fechamento do mês imediatamente."
        icon={<Info size={18} />}
      >
        <HelpItem term="Recálculo">
          O sistema soma as horas manuais ao excedente automático e atualiza os cards e a tabela. Se o serviço tiver
          valor/hora, o valor em reais também é recalculado.
        </HelpItem>
        <HelpItem term="Competência">
          O ajuste aparece no mês escolhido em Competência. Trocar o filtro de mês na tela principal mostra ou oculta
          o registro.
        </HelpItem>
        <HelpItem term="Observações">
          O texto salvo fica visível na tabela e ajuda a explicar o ajuste em uma conferência ou auditoria.
        </HelpItem>
        <HelpNote>
          <ShieldCheck size={14} className="mr-1 inline" />
          Use este recurso apenas para horas que realmente não foram registradas no ponto ou que foram acordadas à
          parte. Lançar manual e também ter a marcação conta a hora duas vezes.
        </HelpNote>
        <HelpNote>
          <CalendarDays size={14} className="mr-1 inline" />
          Se precisar mudar o colaborador, cliente, serviço ou mês de um ajuste existente, exclua o ajuste atual e
          crie um novo com a combinação correta.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
