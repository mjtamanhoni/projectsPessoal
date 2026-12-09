import {
  AlertTriangle,
  Building2,
  Database,
  FileText,
  Gauge,
  History,
  KeyRound,
  ListChecks,
  MessageSquare,
  Save,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function RelatorioIAAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Consulta os dados da empresa em linguagem natural e monta relatórios."
        icon={<Sparkles size={18} />}
      >
        <p>
          A tela tem três abas: <strong>IA</strong> (conversa que gera consultas),{' '}
          <strong>Montar Relatorio</strong> (construtor manual de consultas) e{' '}
          <strong>Configuracao</strong> (chave, modelo e cota da IA).
        </p>
        <HelpNote>
          <ShieldCheck size={14} className="mr-1 inline" />
          A IA acessa os dados da empresa ativa em modo <strong>somente leitura</strong>. Ela não altera
          cadastros.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Aba IA – histórico e cota"
        description="Coluna da esquerda."
        icon={<History size={18} />}
      >
        <HelpItem term="Nova consulta">
          Inicia uma conversa em branco, sem apagar o histórico.
        </HelpItem>
        <HelpItem term="Histórico">
          Lista as conversas anteriores. Clique em uma para reabrir. Ao passar o mouse, o ícone de lixeira
          exclui a conversa (sem desfazer).
        </HelpItem>
        <HelpItem term="Consultas da empresa hoje">
          Mostra quantas consultas foram usadas no dia e o limite da empresa, com barra de progresso. A cota
          é renovada diariamente.
        </HelpItem>
        <HelpItem term="Modelo / chave">
          Indica o modelo em uso e se a chave é da empresa, global do servidor ou se a IA não está
          configurada.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Aba IA – conversa"
        description="Como pedir e o que fazer com o resultado."
        icon={<MessageSquare size={18} />}
      >
        <HelpItem term="Pedido">
          Descreva o relatório em português. Os exemplos na tela e acima do campo podem ser clicados para
          enviar na hora.
        </HelpItem>
        <HelpItem term="Enviar">
          Use o botão de enviar ou <kbd>Enter</kbd>. <kbd>Shift</kbd>+<kbd>Enter</kbd> quebra linha sem
          enviar.
        </HelpItem>
        <HelpItem term="Resultado">
          A resposta traz o texto, a tabela de dados e o total de linhas. A consulta SQL usada fica em
          “Consulta gerada (somente leitura)”.
        </HelpItem>
        <HelpItem term="Gerar PDF / Baixar PDF">
          Geram o PDF da resposta com a tabela e a consulta usada.
        </HelpItem>
        <HelpItem term="Copiar SQL">
          Copia a consulta gerada para a área de transferência.
        </HelpItem>
        <HelpNote>
          <Send size={14} className="mr-1 inline" />
          Enquanto a IA processa, aparece “Analisando seu pedido…”. Erros de cota, chave ou provedor são
          exibidos em vermelho na conversa.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Aba Montar Relatorio"
        description="Construtor manual, sem IA."
        icon={<Database size={18} />}
      >
        <HelpItem term="Tabelas e colunas">
          A lista da esquerda mostra as tabelas dos módulos liberados para a empresa. Arraste ou clique nas
          colunas para adicioná-las ao relatório.
        </HelpItem>
        <HelpItem term="Colunas do relatório">
          Reordene arrastando pelo ícone, defina apelido (AS), formato, alinhamento e filtros por coluna.
          Tabelas de módulos diferentes são unidas por chave estrangeira (LEFT/INNER JOIN).
        </HelpItem>
        <HelpItem term="Agrupar / Ordenar / Filtrar">
          Configure níveis de agrupamento, ordenação e filtros (WHERE) com conectores E/OU.
        </HelpItem>
        <HelpItem term="Executar consulta">
          Roda a consulta somente leitura e mostra a tabela resultante, com a contagem de linhas.
        </HelpItem>
        <HelpItem term="Ver PDF / Baixar PDF / Limpar">
          Exportam o resultado montado ou limpam colunas, filtros, agrupamentos e resultado.
        </HelpItem>
        <HelpNote>
          As tabelas exibidas respeitam os módulos liberados para a empresa. Tabelas sem módulo conhecido
          aparecem no grupo “OUTRAS”.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Aba Configuracao"
        description="Chave, modelo, URL e cota por empresa."
        icon={<Settings2 size={18} />}
      >
        <HelpItem term="Empresa (superadmin)">
          Superadmin escolhe a empresa a configurar. Demais usuários configuram a própria empresa.
        </HelpItem>
        <HelpItem term="Chave da API">
          Chave do provedor (Google AI Studio, OpenAI, Groq). Fica salva e volta ao navegador apenas
          mascarada. Em branco mantém a atual.
        </HelpItem>
        <HelpItem term="Modelo / URL base">
          Opcionais. Sobrepõem o padrão global. Sem preenchimento, valem o modelo e a URL efetivos exibidos
          ao lado.
        </HelpItem>
        <HelpItem term="Cota diária da empresa">
          Limite de consultas por dia (1 a 10000). O padrão é 20.
        </HelpItem>
        <HelpItem term="Salvar configuracao">
          Grava as alterações. Exige a permissão <strong>Editar</strong> em Relatório IA (ou ser superadmin).
        </HelpItem>
        <HelpItem term="Remover chave da empresa">
          Marca a remoção; é preciso salvar para voltar a usar a chave global.
        </HelpItem>
        <HelpNote>
          <KeyRound size={14} className="mr-1 inline" />
          Cada empresa precisa de chave/projeto próprio no provedor para ter cota separada. Sem chave da
          empresa, vale a chave global do servidor.
        </HelpNote>
        <HelpNote>
          <Building2 size={14} className="mr-1 inline" />
          <Gauge size={14} className="mx-1 inline" />
          O quadro “Efetivo” resume modelo, cota e origem da chave que serão realmente usados.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Regras e cuidados"
        description="Antes de usar os resultados."
        icon={<ListChecks size={18} />}
        tone="danger"
      >
        <HelpItem term="Somente leitura">
          A IA e o construtor não alteram dados. Ainda assim, confira os resultados antes de usá-los em
          decisão fiscal.
        </HelpItem>
        <HelpItem term="Cota e custo">
          Consultas consomem a cota diária da empresa e podem gerar custo no provedor da chave usada.
        </HelpItem>
        <HelpItem term="Dados sensíveis">
          A chave nunca volta em texto puro. Não compartilhe o SQL nem os resultados fora do necessário.
        </HelpItem>
        <HelpItem term="Exclusão de histórico">
          Excluir uma conversa é definitivo e não afeta os dados do sistema.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          <FileText size={14} className="mx-1 inline" />
          <Save size={14} className="mx-1 inline" />
          O PDF é gerado com o conteúdo exibido na tela. Revise antes de enviar a terceiros.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
