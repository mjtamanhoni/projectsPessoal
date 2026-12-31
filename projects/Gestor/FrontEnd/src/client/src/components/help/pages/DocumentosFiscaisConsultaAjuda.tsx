import { FileText, ListChecks, Share2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
  HelpTable,
} from '@/components/ui/HelpContent';

export function DocumentosFiscaisConsultaAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Consulta dos documentos fiscais (DANFE e XML) já enviados."
        icon={<FileText size={18} />}
      >
        <p>
          Esta tela permite apenas <strong>visualizar e baixar</strong> os documentos fiscais enviados para a
          empresa. Não há envio nem exclusão de arquivos aqui.
        </p>
        <HelpNote>
          O acesso depende do formulário <strong>Documentos Fiscais - Consulta</strong> e da permissão de
          Visualizar.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Lista de documentos"
        description="Filtros e colunas disponíveis."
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
          </tbody>
        </HelpTable>
        <HelpNote>
          A exclusão de documentos não está disponível nesta tela.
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
          exibido formatado para conferência.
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
