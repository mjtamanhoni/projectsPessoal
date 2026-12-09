import { Download, Eye, FileText, Info, Printer } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function RelatorioProducaoVisualizarAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Escolhe o que fazer com o PDF já gerado do relatório."
        icon={<Eye size={18} />}
      >
        <p>
          O PDF já foi montado com os dados atuais do relatório na tela. Aqui você decide se abre a
          visualização ou baixa o arquivo.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Nada é alterado nos dados. O popup só trata do arquivo PDF.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Atenção ao comportamento de cada um."
        icon={<Download size={18} />}
      >
        <HelpItem term="Visualizar">
          Abre o PDF em visualização, onde você pode conferir e imprimir.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup e <strong>baixa</strong> o PDF gerado. O mesmo acontece ao fechar pelo X ou clicar
          fora.
        </HelpItem>
        <HelpNote>
          <Printer size={14} className="mr-1 inline" />
          Para apenas abrir na tela, use <strong>Visualizar</strong>. Para salvar o arquivo, use{' '}
          <strong>Cancelar</strong>.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Conteúdo do PDF"
        description="O que o arquivo gerado apresenta."
        icon={<FileText size={18} />}
        tone="neutral"
      >
        <p>
          O PDF traz o título do relatório e a data de emissão, seguido dos registros da lista atual. Conforme
          o relatório, podem aparecer colunas de compra, estoque e custo, detalhes de ingredientes, custos de
          fabricação ou vendas de produtos.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          O arquivo sai exatamente com os dados exibidos na tela. Confira a lista antes de visualizar ou
          baixar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
