import { FileText, FolderTree, ListChecks, Share2, Upload } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function DocumentosFiscaisAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Envio de documentos fiscais (DANFE e XML) para o servidor."
        icon={<FileText size={18} />}
      >
        <p>
          A tela permite selecionar um arquivo na máquina, informar a <strong>data de competência</strong> e o
          tipo do documento (<strong>Danfe</strong> ou <strong>XML</strong>). O arquivo é enviado para a pasta
          da empresa no servidor, organizada pelo CNPJ.
        </p>
        <HelpNote>
          Os documentos enviados ficam disponíveis para consulta e download na lista abaixo, filtrando por
          competência e tipo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Como enviar um documento"
        description="Passo a passo do formulário."
        icon={<Upload size={18} />}
      >
        <HelpItem term="1. Data de Competência">
          Informe o mês e o ano de referência. A pasta é criada no formato <strong>AAAAMM</strong> — por
          exemplo, 12/2026 vira <strong>202612</strong>.
        </HelpItem>
        <HelpItem term="2. Tipo de Documento">
          Escolha <strong>Danfe</strong> (PDF, PNG ou JPG) ou <strong>XML</strong> (arquivo .xml).
        </HelpItem>
        <HelpItem term="3. Arquivo">
          Clique em <strong>Selecionar arquivo</strong> e escolha o arquivo na máquina. Tamanho máximo: 32MB.
        </HelpItem>
        <HelpItem term="4. Enviar">
          Clique em <strong>Enviar Documento</strong>. Exige permissão de Incluir.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Onde o arquivo é gravado"
        description="Estrutura de pastas no servidor."
        icon={<FolderTree size={18} />}
        tone="neutral"
      >
        <p>
          O servidor usa o CNPJ da empresa logada como nome da pasta raiz e cria as subpastas de documentos,
          competência e tipo:
        </p>
        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Nível</th>
              <th scope="col">Exemplo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Empresa (CNPJ)</td>
              <td>56134688000157</td>
            </tr>
            <tr>
              <td>Documentos</td>
              <td>Documentos</td>
            </tr>
            <tr>
              <td>Competência</td>
              <td>202612</td>
            </tr>
            <tr>
              <td>Tipo</td>
              <td>Danfe ou XML</td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpNote>
          Se já existir um arquivo com o mesmo nome, o novo é salvo com um número ao lado para não
          sobrescrever o anterior.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Lista de documentos"
        description="Consulta e download dos arquivos enviados."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Ano e Meses de Vigência">
          Filtram a lista pela competência. O ano é selecionado separadamente e é possível marcar um ou
          mais meses juntos. Use <strong>Todos</strong> para marcar os 12 meses.
        </HelpItem>
        <HelpItem term="Tipo">
          Filtra a lista de documentos enviados da empresa logada por Danfe ou XML.
        </HelpItem>
        <HelpItem term="Atualizar">
          Recarrega a lista de arquivos da competência selecionada.
        </HelpItem>
        <HelpTable>
          <thead>
            <tr>
              <th scope="col">Coluna</th>
              <th scope="col">O que significa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ano de Vigência</td>
              <td>Ano da competência do documento.</td>
            </tr>
            <tr>
              <td>Mês de Vigência</td>
              <td>Mês da competência do documento.</td>
            </tr>
            <tr>
              <td>Tipo</td>
              <td>
                Danfe ou XML. Clique no tipo para abrir o documento, visualizar e compartilhar.
              </td>
            </tr>
            <tr>
              <td>Arquivo</td>
              <td>Nome do arquivo salvo no servidor.</td>
            </tr>
            <tr>
              <td>Tamanho</td>
              <td>Tamanho do arquivo.</td>
            </tr>
            <tr>
              <td>Enviado em</td>
              <td>Data e hora em que o arquivo foi gravado.</td>
            </tr>
            <tr>
              <td>Baixar</td>
              <td>Faz o download do arquivo selecionado.</td>
            </tr>
            <tr>
              <td>Excluir</td>
              <td>Remove o arquivo do repositório no servidor. Exige permissão de Excluir.</td>
            </tr>
          </tbody>
        </HelpTable>
        <HelpNote>
          A exclusão é permanente e apaga o arquivo da pasta da empresa no servidor.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Visualizar e compartilhar"
        description="Ao clicar no tipo do documento na lista."
        icon={<Share2 size={18} />}
      >
        <p>
          Clique no tipo (<strong>Danfe</strong> ou <strong>XML</strong>) na coluna <strong>Tipo</strong> para
          abrir a janela de visualização do documento. PDFs e imagens aparecem na própria janela e o XML é
          exibido formatado para conferência antes do envio.
        </p>
        <HelpItem term="Compartilhar">
          Usa o compartilhamento do dispositivo para enviar o arquivo a redes sociais, WhatsApp, e-mail ou
          outros aplicativos. Se o dispositivo não oferecer compartilhamento de arquivos, o documento é
          baixado para compartilhamento manual.
        </HelpItem>
        <HelpItem term="Enviar por e-mail">
          Informe o e-mail de destino e, opcionalmente, uma mensagem. O arquivo segue como anexo. O servidor
          precisa estar com o envio de e-mail configurado (SMTP).
        </HelpItem>
        <HelpItem term="Sem SMTP configurado">
          Se o servidor não tiver SMTP configurado, o arquivo é baixado e o cliente de e-mail padrão é aberto
          com o destinatário preenchido; anexe o arquivo manualmente antes de enviar.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
