import {
  AlertTriangle,
  Info,
  ListChecks,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function PontoExcedenteRemoverAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="É a confirmação de remoção do ajuste manual de horas excedidas de uma linha."
        icon={<Trash2 size={18} />}
      >
        <p>
          Este popup abre pelo menu <strong>Excluir</strong> da tabela. Ele remove apenas as horas lançadas
          manualmente. O excedente calculado pelas marcações continua existindo e é recalculado em seguida.
        </p>
        <HelpNote>
          Remover o ajuste manual <strong>não apaga marcações</strong> nem altera entradas e saídas. Para corrigir o
          ponto em si, use a tela <strong>Ponto Eletrônico · Marcações</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="O que será removido"
        description="Entenda exatamente o efeito da confirmação."
        icon={<Info size={18} />}
        tone="neutral"
      >
        <HelpItem term="Ajuste manual">
          O valor de horas excedidas lançado na tela é zerado. O campo “Ajuste Manual” passa a mostrar “--” ou
          <span className="font-mono"> 00:00:00</span>.
        </HelpItem>
        <HelpItem term="Observações">
          O texto de observações ligado a esse ajuste também é apagado.
        </HelpItem>
        <HelpItem term="Cálculo automático">
          O excedente automático (horas trabalhadas − horas abatidas − base do serviço) é mantido e recalculado. O
          total do mês volta a ser somente o automático.
        </HelpItem>
        <HelpItem term="Valor excedente">
          O valor em reais é recalculado usando o valor/hora do serviço e o novo total, sem o ajuste manual.
        </HelpItem>
        <HelpNote>
          A linha do colaborador, cliente e serviço continua na tabela se houver marcações ou outros ajustes no mês.
          O que deixa de existir é apenas o acréscimo manual.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Quando usar"
        description="Situações típicas para remover o ajuste."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Ajuste lançado por engano">
          Você lançou horas em um colaborador, cliente, serviço ou mês errado. Remova e lance novamente na combinação
          correta.
        </HelpItem>
        <HelpItem term="Hora já registrada no ponto">
          A hora extra foi lançada manualmente, mas depois descobriu-se que a marcação já existia. Remover o ajuste
          evita contar a hora duas vezes.
        </HelpItem>
        <HelpItem term="Acerto cancelado">
          O cliente ou a empresa cancelou a hora extra combinada. A remoção devolve o total ao cálculo automático.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Confirmar ou cancelar"
        description="Como sair do popup."
        icon={<RotateCcw size={18} />}
        tone="neutral"
      >
        <HelpItem term="Remover">
          Confirma a remoção. O popup fecha, a tabela e os cards são atualizados e uma mensagem de sucesso aparece.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem alterar nada. O ajuste manual continua como estava.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Também fecha sem remover. O botão de ajuda (?) ao lado do X abre esta explicação.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Não há botão de desfazer. Se remover por engano, será preciso lançar o ajuste novamente com o valor
          desejado.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Permissão necessária"
        description="Quem pode usar esta ação."
        icon={<ShieldCheck size={18} />}
        tone="danger"
      >
        <HelpItem term="Excluir">
          A opção de remover aparece apenas para usuários com permissão de <strong>Excluir</strong> nesta tela. Sem
          essa permissão, o menu não mostra a ação.
        </HelpItem>
        <HelpNote>
          Se você não vê a opção, peça ao administrador para conferir suas permissões de formulário. A consulta à
          tela continua disponível.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
