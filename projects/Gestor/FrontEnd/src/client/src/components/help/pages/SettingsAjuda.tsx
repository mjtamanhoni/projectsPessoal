import {
  AlertTriangle,
  BookOpen,
  Database,
  DollarSign,
  Download,
  HardDrive,
  Info,
  KeyRound,
  ListChecks,
  Monitor,
  Printer,
  Save,
  Server,
  Settings,
  ShieldCheck,
  Table2,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function SettingsAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="É a central de parâmetros do sistema. Cada aba agrupa um tipo de configuração, e a maioria é aplicada a toda a empresa."
        icon={<Settings size={18} />}
      >
        <p>
          As abas aparecem no topo da tela. Algumas só são exibidas para <strong>superadmin</strong> e a aba
          <strong> Licenças Mobile</strong> só aparece para o superadmin da empresa principal (código 1).
        </p>
        <HelpNote>
          O botão <strong>Salvar</strong> grava as abas de configuração (Servidor, Exibição, Financeiro e
          Impressão). Ele não aparece nas abas <strong>Guia Superadmin</strong> e <strong>Licenças Mobile</strong>,
          e as abas Limpeza, Sequências e Banco de Dados têm ações próprias.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Abas disponíveis"
        description="O que cada aba resolve. Abas restritas só aparecem para superadmin."
        icon={<Table2 size={18} />}
      >
        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Aba</th>
              <th scope="col">Para que serve</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Servidor</td>
              <td>Endereço da API Go usada pelo BFF e limite de requisições.</td>
            </tr>
            <tr>
              <td>Exibição</td>
              <td>Paginação das grids, casas decimais, atualização de Encomendas e tela inicial após o login.</td>
            </tr>
            <tr>
              <td>Financeiro</td>
              <td>Categorias padrão usadas ao gerar contas a receber e a pagar.</td>
            </tr>
            <tr>
              <td>Impressão</td>
              <td>Impressora térmica, portas, página de código e Print Agent.</td>
            </tr>
            <tr>
              <td>Limpeza (superadmin)</td>
              <td>Remove os dados de uma empresa mantendo o cadastro dela.</td>
            </tr>
            <tr>
              <td>Sequências</td>
              <td>Recalcula os contadores de ID por empresa.</td>
            </tr>
            <tr>
              <td>Banco de Dados (superadmin)</td>
              <td>Mostra e aplica migrações pendentes.</td>
            </tr>
            <tr>
              <td>Instalação do App (superadmin)</td>
              <td>Envia APKs e gera QR Codes de instalação dos aplicativos.</td>
            </tr>
            <tr>
              <td>Guia Superadmin (superadmin)</td>
              <td>Passo a passo para configurar uma empresa nova; permite imprimir o guia.</td>
            </tr>
            <tr>
              <td>Licenças Mobile (superadmin, empresa 1)</td>
              <td>Tokens do APK offline e solicitações de desbloqueio.</td>
            </tr>
          </tbody>
        </HelpTable>
      </HelpSection>

      <HelpSection
        title="Servidor e limite de requisições"
        description="Aba Servidor. Define como o BFF fala com a API Go e quantas requisições são aceitas."
        icon={<Server size={18} />}
      >
        <HelpItem term="Protocolo / Host / Porta">
          Formam a URL da API Go usada pelo BFF. O texto da tela lembra que o endereço também é definido no{' '}
          <code>.env</code> do BFF pela variável <code>HORSE_API_BASE_URL</code>.
        </HelpItem>
        <HelpItem term="Máximo por janela (15 min)">
          Limite de requisições por janela de 15 minutos. Aceita valores de 100 a 100.000; o padrão é 1.000.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Alterar estes campos exige <strong>Salvar</strong>. Em caso de dúvida, não mexa no host/porta sem
          confirmar com quem administra o servidor.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Exibição e tela inicial"
        description="Aba Exibição. Controla o comportamento das grids e o que abre após o login."
        icon={<Monitor size={18} />}
      >
        <HelpItem term="Registros por página (grid)">
          Quantidade padrão de linhas por página nas tabelas. Vai de 5 a 100.
        </HelpItem>
        <HelpItem term="Opções de página">
          Lista de tamanhos de página separada por vírgulas (ex.: <code>5, 10, 15, 20, 30, 50</code>).
        </HelpItem>
        <HelpItem term="Decimais">
          Casas decimais usadas na exibição de números, de 0 a 10.
        </HelpItem>
        <HelpItem term="Atualização de Encomendas">
          Intervalo, em segundos, para recarregar a lista de Encomendas automaticamente. Use <strong>0</strong>{' '}
          para desativar e atualizar só manualmente.
        </HelpItem>
        <HelpItem term="Módulo Inicial / Formulário Inicial">
          Após o login, o sistema redireciona para o módulo e o formulário escolhidos. O formulário só pode ser
          escolhido depois do módulo. Em branco, o sistema abre o menu normal (ou o formulário padrão do módulo).
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Financeiro"
        description="Aba Financeiro. Define as categorias usadas automaticamente em vendas e compras."
        icon={<DollarSign size={18} />}
      >
        <HelpItem term="Categoria padrão (venda)">
          Categoria aplicada à conta a receber criada ao registrar uma venda.
        </HelpItem>
        <HelpItem term="Categoria padrão (compra)">
          Categoria aplicada à conta a pagar criada ao registrar uma compra de insumo.
        </HelpItem>
        <HelpNote>
          As opções vêm dos cadastros de categorias de contas a receber e a pagar. Sem categoria padrão, o
          lançamento pode ser criado sem classificação.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Impressora térmica e Print Agent"
        description="Aba Impressão. Configura a impressão de cupons não fiscais."
        icon={<Printer size={18} />}
      >
        <HelpItem term="Detectar Impressora">
          Procura portas de impressora no servidor e lista as encontradas. Use <strong>Usar</strong> para
          escolher uma.
        </HelpItem>
        <HelpItem term="Testar Impressão">
          Envia um teste para a porta configurada. A mensagem mostra se saiu pelo Print Agent ou pela impressão
          local.
        </HelpItem>
        <HelpItem term="Porta manual">
          Aceita valores como <code>USB001</code>, <code>COM3</code> ou{' '}
          <code>TCP:192.168.1.100:9100</code>.
        </HelpItem>
        <HelpItem term="Print Agent">
          Roda no <strong>PC local</strong> onde a impressora USB está ligada, não pelo Remote Desktop. Use{' '}
          <strong>Baixar Instalador</strong> na primeira vez e <strong>Iniciar Agent</strong> depois. A tela
          mostra o status e permite escolher a impressora de cada agent.
        </HelpItem>
        <HelpItem term="Página de código / Colunas">
          Ajustam acentos e largura do cupom. O padrão é PC860 (Português) e 48 colunas.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          O agent precisa estar aberto para imprimir. Se os acentos saírem errados, troque a página de código e
          teste de novo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Limpeza, Sequências e Banco de Dados"
        description="Ações administrativas. Limpeza e Banco de Dados são exclusivas de superadmin."
        icon={<Database size={18} />}
        tone="danger"
      >
        <HelpItem term="Limpeza de Dados">
          Remove permanentemente todos os registros da empresa selecionada, mantendo apenas o cadastro da
          empresa. Não tem desfazer e pede confirmação.
        </HelpItem>
        <HelpItem term="Sequências de ID">
          Varre as tabelas e atualiza <code>empresa_sequences</code> com o maior ID de cada tabela por empresa.
          Use quando a tabela de sequências estiver corrompida ou apagada.
        </HelpItem>
        <HelpItem term="Banco de Dados">
          Lista migrações por situação (pendentes, aplicadas ou todas). Cada migração é aplicada uma única vez
          pelo botão <strong>Aplicar</strong>.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Limpeza é irreversível. Confirme a empresa duas vezes antes de executar e faça backup quando possível.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Instalação do App"
        description="Aba Instalação do App (superadmin). Distribui os APKs por QR Code."
        icon={<Download size={18} />}
      >
        <HelpItem term="App Cliente (Chegou)">
          Envie o APK (o arquivo é salvo como <code>app-chegou.apk</code>). A lista mostra nome, versão e
          tamanho, com QR Code do link de download.
        </HelpItem>
        <HelpItem term="App Produção (Fábrica)">
          Envie o APK do app de produção (salvo como <code>app-producao.apk</code>) e use o QR Code para instalar.
        </HelpItem>
        <HelpItem term="QR Code e impressão">
          O QR Code abre o link de download do APK. O botão de impressora gera uma folha com o QR e as instruções
          de instalação.
        </HelpItem>
        <HelpItem term="Excluir APK">
          Remove o arquivo da lista após confirmação. O QR Code e o link deixam de funcionar.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Guia Superadmin e Licenças Mobile"
        description="As duas últimas abas exclusivas de superadmin."
        icon={<BookOpen size={18} />}
        tone="neutral"
      >
        <HelpItem term="Guia Superadmin">
          Mostra os 8 passos para configurar uma empresa nova (empresa, módulos, usuários, permissões, formas de
          pagamento, produção, configurações e teste de acesso). O botão <strong>Imprimir Guia</strong> gera o PDF.
        </HelpItem>
        <HelpItem term="Licenças Mobile">
          Gere tokens para o APK offline de Títulos a Pagar. O código do aparelho (8 caracteres) é opcional; sem
          ele, a licença vale em vários aparelhos. Validade em branco gera licença permanente.
        </HelpItem>
        <HelpItem term="Solicitações de desbloqueio">
          O app envia a solicitação, você envia a chave PIX, o cliente paga e você usa <strong>Desbloquear</strong>{' '}
          para liberar. Comprovantes podem ser anexados e revogações ficam registradas.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Cuidados ao usar"
        description="Resumo do que salva e do que é imediato."
        icon={<ShieldCheck size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava as abas Servidor, Exibição, Financeiro e Impressão. Sem clicar em Salvar, as alterações dessas
          abas não são aplicadas.
        </HelpItem>
        <HelpItem term="Ações imediatas">
          Detectar/Testar impressora, Limpar dados, Atualizar sequências e Aplicar migração executam na hora,
          com confirmação quando necessário.
        </HelpItem>
        <HelpItem term="Restrição por perfil">
          Abas de limpeza, banco de dados, instalação e guia exigem superadmin. Licenças Mobile exige superadmin
          da empresa principal.
        </HelpItem>
        <HelpNote>
          <ListChecks size={14} className="mr-1 inline" />
          Antes de salvar, confira a aba aberta: o botão Salvar envia o conjunto de configurações, não apenas a
          aba visível.
        </HelpNote>
        <HelpNote>
          <KeyRound size={14} className="mr-1 inline" />
          Para o passo a passo de uma empresa nova, use a aba <strong>Guia Superadmin</strong>.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
