import {
  AlertTriangle,
  Camera,
  Clock,
  ListChecks,
  MapPin,
  Save,
  User,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function PontoMarcacaoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="É aqui que você lança uma nova batida de ponto ou corrige uma marcação existente. Todos os campos com asterisco (*) são obrigatórios."
        icon={<Clock size={18} />}
      >
        <p>
          O popup abre pelo botão <strong>Nova Marcação</strong> da tela ou pelo ícone de lápis na coluna Ações da
          tabela. No modo <strong>Nova</strong>, ele já preenche a data e a hora atuais e sugere o tipo (Entrada ou
          Saída). No modo <strong>Editar</strong>, ele carrega os dados que já estavam salvos.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos do formulário"
        description="O que cada campo pede e por que ele importa."
        icon={<User size={18} />}
      >
        <HelpItem term="Usuário *">
          O colaborador que bateu o ponto. É ele que aparece no fechamento e nos filtros. Ao escolher o usuário, o
          sistema busca qual deveria ser a próxima batida (entrada ou saída) daquele dia.
        </HelpItem>
        <HelpItem term="Cliente *">
          Cliente para quem o serviço foi prestado. Compõe a linha do fechamento junto com o serviço.
        </HelpItem>
        <HelpItem term="Serviço *">
          Serviço executado. É o serviço que guarda o <strong>valor/hora</strong> usado no cálculo do excedente e a
          base mensal de horas. Ao escolher o serviço, o valor/hora é preenchido automaticamente.
        </HelpItem>
        <HelpItem term="Data *">
          Dia em que a marcação aconteceu. Vem preenchida com a data de hoje; ajuste se estiver lançando um dia
          anterior.
        </HelpItem>
        <HelpItem term="Hora *">
          Horário exato da batida. Vem preenchida com a hora atual; ajuste para o horário real.
        </HelpItem>
        <HelpItem term="Tipo *">
          <strong>Entrada</strong> ou <strong>Saída</strong>. Ao criar uma marcação nova, o campo é automático: o
          sistema alterna com base na última batida do colaborador naquele dia. Ao editar, você pode trocar
          manualmente entre Entrada e Saída.
        </HelpItem>
        <HelpItem term="Observações">
          Campo livre para qualquer anotação (ex.: “atraso por chuva”, “cliente pediu hora extra”). Não é
          obrigatório.
        </HelpItem>
        <HelpNote>
          Ao criar uma marcação, o formulário lembra o último usuário, cliente e serviço usados. Isso agiliza o
          lançamento de várias batidas seguidas.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Aviso de entrada em aberto"
        description="Aparece quando existe um dia anterior sem a saída registrada."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <p>
          O sistema entende que todo dia começa com uma <strong>Entrada</strong> e termina com uma{' '}
          <strong>Saída</strong>. Se houver uma entrada sem a saída correspondente, o popup mostra um aviso em
          amarelo.
        </p>
        <HelpItem term="Fechar dia anterior">
          Preenche automaticamente a data e a hora da saída pendente (normalmente 23:59) para você concluir aquele
          dia antes de iniciar um novo. Depois é só salvar.
        </HelpItem>
        <HelpNote>
          Ignorar o aviso pode bagunçar o cálculo de horas: entradas e saídas precisam estar em pares no mesmo dia.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Geolocalização"
        description="Opcional. Registra onde o colaborador estava no momento da batida."
        icon={<MapPin size={18} />}
        tone="neutral"
      >
        <HelpItem term="Botão Capturar">
          Pede ao navegador a localização atual do dispositivo. Pode aparecer um pedido de permissão — é preciso
          aceitar. Depois de capturada, as coordenadas aparecem em um link que abre o ponto no mapa.
        </HelpItem>
        <HelpItem term="Buscando...">
          Enquanto o navegador procura o sinal de GPS, o botão fica ocupado. Se demorar ou for negado, aparece uma
          mensagem de erro e o lançamento pode continuar sem localização.
        </HelpItem>
        <HelpNote>
          A localização é apenas informativa: não impede salvar a marcação. Em computadores sem GPS, o navegador
          pode usar a localização aproximada pela rede.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Foto do usuário"
        description="Opcional. Serve como comprovação de quem estava no local."
        icon={<Camera size={18} />}
      >
        <HelpItem term="Botão Anexar">
          Abre a câmera (no celular) ou a galeria/arquivo (no computador). A imagem é reduzida automaticamente para
          ocupar menos espaço no banco.
        </HelpItem>
        <HelpItem term="Remover">
          Apaga a foto escolhida antes de salvar. A miniatura e o tamanho em KB somem da tela.
        </HelpItem>
        <HelpNote>
          A foto anexada fica visível na coluna <strong>Foto</strong> da tabela de marcações e pode ser ampliada com
          um clique.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botões do popup"
        description="Como concluir ou desistir do lançamento."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Cancelar">
          Fecha o popup sem salvar nada. Se você estava editando, as alterações são descartadas.
        </HelpItem>
        <HelpItem term="Salvar">
          Grava a marcação. O popup fecha, a lista e o fechamento do mês são recalculados e uma mensagem de sucesso
          aparece no canto da tela.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Fecha o popup como o Cancelar. O botão de ajuda (?) ao lado fica disponível a qualquer momento para
          consultar esta explicação.
        </HelpItem>
        <HelpItem term="Validações">
          Se faltar um campo obrigatório ou a data/hora estiver inválida, o sistema mostra a mensagem em vermelho
          embaixo do campo e não salva até corrigir.
        </HelpItem>
        <ListChecks size={14} className="mr-1 inline" />
        <span className="text-sm">
          Dica: lance entrada e saída em pares e confira o Tipo antes de salvar para o fechamento sair certo.
        </span>
      </HelpSection>
    </HelpContent>
  );
}
