import { ArrowRightLeft, Info, ListChecks, Receipt } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EncomendaEtapaAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Muda a etapa de uma encomenda."
        icon={<ArrowRightLeft size={18} />}
      >
        <p>
          Mostra a etapa atual e o cliente e permite escolher a próxima etapa. Abre pelo item{' '}
          <strong>Alterar Etapa</strong> do menu da linha e exige permissão de baixa em encomendas.
        </p>
      </HelpSection>

      <HelpSection
        title="Etapas disponíveis"
        description="As opções dependem da etapa atual."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Aguardando">
          Permite Em produção ou Cancelada.
        </HelpItem>
        <HelpItem term="Em produção">
          Permite Finalizado ou Cancelada.
        </HelpItem>
        <HelpItem term="Finalizado">
          Permite Saiu p/ Entrega.
        </HelpItem>
        <HelpItem term="Saiu p/ Entrega">
          Permite Entregue ou Cancelada.
        </HelpItem>
        <HelpItem term="Entregue / Cancelada">
          Não há próxima etapa, então o item Alterar Etapa não aparece para essas situações.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Finalizar e confirmar"
        description="Dados da venda e botões."
        icon={<Receipt size={18} />}
      >
        <HelpItem term="Data da Venda *">
          Aparece ao escolher Finalizado. É obrigatória para liberar o salvamento.
        </HelpItem>
        <HelpItem term="Venda já foi recebida?">
          Marca se a venda gerada já entrou como recebida. Começa marcada.
        </HelpItem>
        <HelpItem term="Salvar Etapa">
          Confirma a mudança e recarrega a lista. Ao escolher Finalizado, o cupom da venda gerada é
          aberto.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem alterar a etapa.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Finalizado gera a venda do pedido; as etapas seguintes tratam apenas da entrega.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
