import { Download, Eye, FileText, Info } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function AcompanharRelatorioAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Confirmação após gerar um relatório."
        icon={<FileText size={18} />}
      >
        <p>
          Aparece depois de escolher um relatório no menu. O título indica qual foi gerado:
          Relatório Sintético, Analítico por Produtos ou Analítico por Cliente. A geração usa as
          encomendas da data selecionada.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Visualizar ou cancelar."
        icon={<Eye size={18} />}
        tone="neutral"
      >
        <HelpItem term="Visualizar">
          Abre o PDF do relatório no navegador.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup e baixa o arquivo.
        </HelpItem>
        <HelpItem term="Fechar">
          O botão de fechar também fecha o popup e baixa o arquivo.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Sobre o arquivo"
        description="Nome e destino do PDF."
        icon={<Download size={18} />}
      >
        <HelpItem term="Nome do arquivo">
          Usa o título do relatório e a data selecionada, no formato .pdf.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Visualizar mostra o PDF na hora; cancelar ou fechar guarda uma cópia do PDF no computador.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
