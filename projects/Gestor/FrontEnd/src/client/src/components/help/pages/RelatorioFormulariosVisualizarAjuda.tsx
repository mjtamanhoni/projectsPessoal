import { Download, Eye, Info, Printer } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function RelatorioFormulariosVisualizarAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Escolhe o que fazer com o PDF já gerado da relação de formulários."
        icon={<Eye size={18} />}
      >
        <p>
          O PDF já foi montado com a lista atual. Aqui você decide se abre a visualização ou baixa o arquivo.
        </p>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Nada é alterado no cadastro de formulários. O popup só trata do arquivo PDF.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Atenção ao comportamento de cada um."
        icon={<Download size={18} />}
      >
        <HelpItem term="Visualizar">
          Abre o PDF em visualização, onde você pode imprimir ou salvar.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup e <strong>baixa</strong> o PDF gerado. O mesmo acontece ao fechar pelo X ou clicar fora.
        </HelpItem>
        <HelpNote>
          <Printer size={14} className="mr-1 inline" />
          Para apenas abrir na tela, use <strong>Visualizar</strong>. Para salvar o arquivo, use{' '}
          <strong>Cancelar</strong>.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
