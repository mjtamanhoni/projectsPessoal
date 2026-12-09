import { ListChecks, Save, Tags } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function CategoriaFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita uma categoria na aba escolhida (Pagar ou Receber)."
        icon={<Tags size={18} />}
      >
        <p>
          Abre pelo botão <strong>Nova Categoria</strong> ou pela ação <strong>Editar</strong>. A categoria é
          salva no tipo que está aberto na tela.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Dados da categoria."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Nome *">
          Nome da categoria. Obrigatório.
        </HelpItem>
        <HelpItem term="Descrição">
          Texto complementar. Opcional.
        </HelpItem>
        <HelpItem term="Ativo">
          Marca se a categoria está em uso. Vem marcado por padrão. Desmarcar equivale a desativá-la.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="Como concluir ou cancelar."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava a categoria e atualiza a lista.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha sem salvar. Alterações são descartadas.
        </HelpItem>
        <HelpNote>
          O tipo (Pagar/Receber) não é escolhido aqui: ele segue a aba que estava aberta ao clicar em Nova
          Categoria ou Editar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
