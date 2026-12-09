import { Factory, Filter, Layers, MousePointerClick, Table2 } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpSection,
} from '@/components/ui/HelpContent';

export function FabricacoesAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve esta tela"
        description="Lista as fabricações e permite cadastrar, editar, excluir e imprimir."
        icon={<Factory size={18} />}
      >
        <p>
          A tela mostra as fabricações dentro do período filtrado, com os custos de insumos, custos
          adicionais e custo unitário de cada registro.
        </p>
      </HelpSection>

      <HelpSection
        title="Filtros"
        description="Definem o período das fabricações exibidas."
        icon={<Filter size={18} />}
        tone="neutral"
      >
        <HelpItem term="Data inicial / final">
          Limitam a lista pela data da fabricação. O padrão é o mês corrente.
        </HelpItem>
        <HelpItem term="Limpar">
          Remove as datas e volta a considerar todos os registros.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Colunas"
        description="Dados apresentados em cada linha."
        icon={<Table2 size={18} />}
        tone="neutral"
      >
        <HelpItem term="Código">
          Identificador da fabricação. Pode ser ordenado.
        </HelpItem>
        <HelpItem term="Produto / Quantidade">
          Produto fabricado e a quantidade produzida, com duas casas decimais.
        </HelpItem>
        <HelpItem term="Custo Insumos / Custo Adic. / Custo Total">
          Valores em reais dos insumos, dos custos adicionais e a soma dos dois.
        </HelpItem>
        <HelpItem term="Custo Unit. / Data">
          Custo por unidade produzida e a data da fabricação.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Custos adicionais expandidos"
        description="Aparecem ao abrir a linha da fabricação."
        icon={<Layers size={18} />}
      >
        <HelpItem term="Atualizar">
          Recarrega a lista de custos adicionais daquela fabricação.
        </HelpItem>
        <HelpItem term="Adicionar">
          Abre o popup de novo custo adicional. Requer permissão de inclusão.
        </HelpItem>
        <HelpItem term="Cód / Tipo de Custo / Valor">
          Cada custo adicional é listado com seu tipo e valor. Sem registros, mostra o aviso de que
          nenhum custo foi cadastrado.
        </HelpItem>
        <HelpItem term="Editar / Excluir (linha do custo)">
          Alteram ou removem o custo adicional, conforme as permissões de edição e exclusão.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Ações"
        description="Botões do topo e da lista."
        icon={<MousePointerClick size={18} />}
        tone="neutral"
      >
        <HelpItem term="Nova Fabricação">
          Abre o formulário de cadastro. Requer permissão de inclusão.
        </HelpItem>
        <HelpItem term="Editar / Excluir">
          Abrem a edição ou o diálogo de exclusão da fabricação selecionada.
        </HelpItem>
        <HelpItem term="Imprimir">
          Gera a impressão da lista filtrada, incluindo os custos adicionais.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
