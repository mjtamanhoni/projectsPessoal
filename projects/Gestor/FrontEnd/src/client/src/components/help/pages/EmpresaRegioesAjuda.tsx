import {
  AlertTriangle,
  Info,
  ListChecks,
  MapPin,
  Save,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EmpresaRegioesAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Define as cidades atendidas pela empresa."
        icon={<MapPin size={18} />}
      >
        <p>
          O popup mostra o mapa e a lista de cidades. Marque as cidades que a empresa atende e clique em{' '}
          <strong>Salvar regiões</strong>. A lista é substituída pelo conjunto selecionado.
        </p>
        <HelpNote>
          Empresa sem nenhuma cidade cadastrada continua atendendo <strong>todas as regiões</strong>. Cadastre
          cidades apenas para restringir o atendimento.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Como selecionar"
        description="Mapa, busca e atalhos por estado."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Mapa">
          Clique nas cidades do estado ativo para marcar ou desmarcar.
        </HelpItem>
        <HelpItem term="Estado">
          Troca o estado exibido no mapa e na lista.
        </HelpItem>
        <HelpItem term="Buscar cidade">
          Filtra as cidades do estado pelo nome. A lista mostra até 400 resultados; refine a busca para ver as
          demais.
        </HelpItem>
        <HelpItem term="Todas de UF / Limpar UF">
          Marca ou desmarca todas as cidades do estado ativo de uma vez.
        </HelpItem>
        <HelpItem term="Cidades selecionadas">
          Mostra os chips das cidades já marcadas, com o total por estado. Clique no chip ou em “Limpar todas”
          para remover.
        </HelpItem>
        <HelpItem term="Atualizar (↻)">
          Recarrega as regiões salvas da empresa, descartando alterações não salvas.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Salvar e cuidados"
        description="O que acontece ao sair."
        icon={<Save size={18} />}
        tone="danger"
      >
        <HelpItem term="Salvar regiões">
          Grava a seleção atual. Se salvar com a lista vazia, a empresa volta a atender todas as cidades.
        </HelpItem>
        <HelpItem term="Fechar">
          Fecha sem salvar. As alterações não salvas são perdidas.
        </HelpItem>
        <HelpNote>
          <Info size={14} className="mr-1 inline" />
          Confira o total de cidades antes de salvar. As regiões afetam onde a empresa aceita entregas.
        </HelpNote>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Não há confirmação ao fechar com alterações pendentes. Se errou, reabra e recarregue antes de salvar.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
