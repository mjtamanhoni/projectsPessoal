import { Info, ListChecks, Tags } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function AdicionalClassificacaoAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Vincula uma classificação a um adicional."
        icon={<Tags size={18} />}
      >
        <p>
          Abre pelo botão <strong>Adicionar</strong> ou pela ação de editar dentro das
          classificações de um adicional. No modo de edição, a classificação atual é trocada.
        </p>
      </HelpSection>

      <HelpSection
        title="Campo"
        description="Escolha da classificação."
        icon={<ListChecks size={18} />}
        tone="neutral"
      >
        <HelpItem term="Classificação">
          Lista apenas as classificações ativas que ainda não estão vinculadas a este adicional. Ao
          editar, a classificação atual também aparece.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Se não houver classificação disponível, cadastre na tela Classificação de Produtos.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botões e efeito"
        description="Como concluir ou cancelar."
        icon={<Tags size={18} />}
      >
        <HelpItem term="Salvar">
          Grava o vínculo. Em edição, o vínculo antigo é removido e o novo é gravado. Fica
          desabilitado enquanto nenhuma classificação está selecionada.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem alterar os vínculos do adicional.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
