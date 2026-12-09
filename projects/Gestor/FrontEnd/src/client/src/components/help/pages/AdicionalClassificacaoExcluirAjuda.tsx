import { AlertTriangle, Info, Unlink } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function AdicionalClassificacaoExcluirAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="O que este popup faz"
        description="Pede a confirmação para remover uma classificação de um adicional."
        icon={<Unlink size={18} />}
      >
        <p>
          Abre pelo ícone de remover na tabela de classificações do adicional, dentro da linha
          expandida. Remove apenas o vínculo com este adicional.
        </p>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como confirmar ou desistir."
        icon={<Unlink size={18} />}
        tone="neutral"
      >
        <HelpItem term="Remover">
          Confirma a remoção do vínculo. A tabela de classificações é recarregada.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem remover. O mesmo vale para o X ou clicar fora.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Atenção"
        description="O cadastro da classificação não é excluído."
        icon={<AlertTriangle size={18} />}
        tone="danger"
      >
        <HelpItem term="Apenas o vínculo">
          A classificação continua existindo na tela Classificação de Produtos; sai somente da lista
          deste adicional.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Para voltar a vinculá-la, use o botão Adicionar na mesma linha expandida.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
