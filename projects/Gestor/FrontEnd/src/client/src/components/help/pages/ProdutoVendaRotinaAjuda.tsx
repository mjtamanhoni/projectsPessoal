import { ListChecks, ShoppingCart } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';
import { useModule } from '@/context/ModuleContext';

export type ContextoRotina = 'original' | 'padrao';

interface PassoRotina {
  term: string;
  texto: ReactNode;
}

const normalizar = (nome?: string) => (nome ?? '').toUpperCase();

function passosDelivery(padrao: boolean): PassoRotina[] {
  const sufixo = padrao ? ' Padrão' : '';

  return [
    {
      term: `1. Classificações${sufixo}`,
      texto: (
        <>
          Cadastre as categorias do cardápio (ex.: Lanches, Bebidas) em{' '}
          <strong>Classificações{sufixo}</strong>. É o que organiza o produto e libera os
          adicionais por categoria.
        </>
      ),
    },
    {
      term: `2. Marcas${sufixo} (opcional)`,
      texto: (
        <>
          Cadastre a marca do produto em <strong>Marcas{sufixo}</strong>. Depois ela poderá ser
          escolhida no produto de venda.
        </>
      ),
    },
    {
      term: `3. Adicionais${sufixo} (opcional)`,
      texto: (
        <>
          Em <strong>Adicionais{sufixo}</strong>, informe nome, descrição e preço de cada adicional
          (ex.: bacon, queijo extra).
        </>
      ),
    },
    {
      term: `4. Adicionais x Classificações${sufixo} (opcional)`,
      texto: (
        <>
          Na linha do adicional, abra <strong>Classificações do Adicional</strong> e vincule as
          categorias em que ele pode ser oferecido.
        </>
      ),
    },
    {
      term: '5. Produtos fabricados / Insumos / Receitas (se o Delivery também produzir)',
      texto: (
        <>
          Se o produto for fabricado internamente, cadastre antes: <strong>Insumos</strong> →{' '}
          <strong>Produtos Fabricados</strong> → <strong>Ingredientes da Receita</strong> →{' '}
          <strong>Adicionais do Produto</strong>. Se o produto for apenas revenda, pule este passo.
        </>
      ),
    },
    {
      term: `6. Produto de venda${sufixo}`,
      texto: (
        <>
          Em <strong>Produtos de Venda{sufixo}</strong>, clique em <strong>Novo Produto</strong> e
          preencha: nome, descrição, preço, marca (opcional), produto fabricado de origem (opcional),
          classificação, foto e ativo. Clique em <strong>Salvar</strong>.
        </>
      ),
    },
    {
      term: `7. Itens do produto de venda${sufixo} (opcional)`,
      texto: (
        <>
          Na linha do produto, abra os itens e clique em <strong>Novo Item</strong>: escolha o
          adicional de preço (ou nenhum), informe o nome, marque se pode ser removido/adicionado e a
          ordem.
        </>
      ),
    },
    {
      term: '8. Venda e encomenda',
      texto: (
        <>
          Com o produto e os itens prontos, use <strong>Vendas Produto</strong> ou{' '}
          <strong>Encomendas</strong> para comercializar.
        </>
      ),
    },
  ];
}

function passosProducao(padrao: boolean): PassoRotina[] {
  const sufixo = padrao ? ' Padrão' : '';

  return [
    {
      term: `1. Insumos${sufixo}`,
      texto: (
        <>
          Cadastre as matérias-primas em <strong>Insumos{sufixo}</strong>: nome, unidade, custo médio
          e, se quiser, fornecedor e marca.
        </>
      ),
    },
    {
      term: `2. Marcas${sufixo} (opcional)`,
      texto: (
        <>
          Cadastre as marcas em <strong>Marcas{sufixo}</strong>. Elas podem ser usadas nos insumos e
          no produto de venda.
        </>
      ),
    },
    {
      term: `3. Classificações${sufixo}`,
      texto: (
        <>
          Cadastre as categorias em <strong>Classificações{sufixo}</strong> para organizar os
          produtos de venda e os adicionais.
        </>
      ),
    },
    {
      term: `4. Custos adicionais${sufixo} (opcional)`,
      texto: (
        <>
          Em <strong>Custos Adicionais{sufixo}</strong>, cadastre os tipos de custo usados na
          fabricação (ex.: gás, embalagem).
        </>
      ),
    },
    {
      term: `5. Adicionais${sufixo} (opcional)`,
      texto: (
        <>
          Em <strong>Adicionais{sufixo}</strong>, informe nome, descrição e preço dos adicionais que
          poderão ser oferecidos.
        </>
      ),
    },
    {
      term: `6. Adicionais x Classificações${sufixo} (opcional)`,
      texto: (
        <>
          Na linha do adicional, abra <strong>Classificações do Adicional</strong> e vincule as
          categorias permitidas.
        </>
      ),
    },
    {
      term: `7. Produto fabricado${sufixo}`,
      texto: (
        <>
          Em <strong>Produtos Fabricados{sufixo}</strong>, clique em <strong>Novo Produto</strong> e
          preencha nome, unidade, rendimento, custo unitário, margem, valor de venda sugerido, preço e
          foto.
        </>
      ),
    },
    {
      term: `8. Receita do produto fabricado${sufixo}`,
      texto: (
        <>
          Na linha do produto fabricado, abra <strong>Ingredientes da Receita</strong> e clique em{' '}
          <strong>Adicionar</strong> para escolher cada insumo e a quantidade. A mesma tela aparece em{' '}
          <strong>Receitas Ingredientes</strong>.
        </>
      ),
    },
    {
      term: `9. Adicionais do produto fabricado${sufixo} (opcional)`,
      texto: (
        <>
          Ainda na linha do produto fabricado, em <strong>Adicionais do Produto</strong>, marque os
          adicionais que podem ser usados nele.
        </>
      ),
    },
    {
      term: `10. Produto de venda${sufixo}`,
      texto: (
        <>
          Em <strong>Produtos de Venda{sufixo}</strong>, clique em <strong>Novo Produto</strong> e
          preencha: nome, descrição, preço, marca (opcional), produto fabricado de origem (opcional),
          classificação, foto e ativo. Clique em <strong>Salvar</strong>.
        </>
      ),
    },
    {
      term: `11. Itens do produto de venda${sufixo} (opcional)`,
      texto: (
        <>
          Na linha do produto de venda, abra os itens e clique em <strong>Novo Item</strong>: escolha
          o adicional de preço (ou nenhum), informe o nome, marque se pode ser removido/adicionado e a
          ordem.
        </>
      ),
    },
    {
      term: '12. Fabricação, estoque e venda',
      texto: (
        <>
          Com a base pronta, registre <strong>Fabricações</strong>, acompanhe o{' '}
          <strong>Estoque</strong> e comercialize em <strong>Vendas Produto</strong> ou{' '}
          <strong>Encomendas</strong>.
        </>
      ),
    },
  ];
}

function BlocoRotina({
  titulo,
  descricao,
  passos,
}: {
  titulo: string;
  descricao: string;
  passos: PassoRotina[];
}) {
  return (
    <HelpSection title={titulo} description={descricao} icon={<ListChecks size={18} />}>
      {passos.map((passo) => (
        <HelpItem key={passo.term} term={passo.term}>
          {passo.texto}
        </HelpItem>
      ))}
    </HelpSection>
  );
}

export function ProdutoVendaRotinaAjuda({ contexto }: { contexto: ContextoRotina }) {
  const { selectedModule } = useModule();
  const modulo = normalizar(selectedModule?.nome);
  const padrao = contexto === 'padrao';
  const delivery = passosDelivery(padrao);
  const producao = passosProducao(padrao);

  const ehDelivery = modulo.includes('DELIVERY');
  const ehProducao = modulo.includes('PRODUCAO') || modulo.includes('PRODUÇÃO');

  return (
    <>
      <HelpSection
        title={padrao ? 'Rotina do produto de venda no catálogo padrão' : 'Rotina do produto de venda'}
        description="O que cadastrar antes do produto e a ordem correta dos passos."
        icon={<ShoppingCart size={18} />}
        tone="neutral"
      >
        <p>
          O produto de venda depende dos cadastros abaixo. Faça nesta ordem para que as opções
          apareçam nos campos do produto e dos itens.
        </p>
        {!padrao && ehDelivery && (
          <HelpNote>Módulo atual: <strong>Delivery</strong> — siga primeiro o roteiro do Delivery.</HelpNote>
        )}
        {!padrao && ehProducao && (
          <HelpNote>Módulo atual: <strong>Produção</strong> — siga primeiro o roteiro da Produção.</HelpNote>
        )}
        {padrao && (
          <HelpNote>
            No catálogo padrão as telas têm o mesmo comportamento das telas originais. O que for
            cadastrado aqui é copiado para as empresas em <strong>Replicar Cadastros Padrão</strong>.
          </HelpNote>
        )}
      </HelpSection>

      {ehProducao && !ehDelivery ? (
        <>
          <BlocoRotina
            titulo="Passo a passo — Produção"
            descricao="Base de fabricação e venda do módulo Produção."
            passos={producao}
          />
          <BlocoRotina
            titulo="Passo a passo — Delivery"
            descricao="Referência quando o produto também é vendido no Delivery."
            passos={delivery}
          />
        </>
      ) : (
        <>
          <BlocoRotina
            titulo="Passo a passo — Delivery"
            descricao="Base de produtos e adicionais do módulo Delivery."
            passos={delivery}
          />
          <BlocoRotina
            titulo="Passo a passo — Produção"
            descricao="Referência quando o produto também é fabricado no módulo Produção."
            passos={producao}
          />
        </>
      )}
    </>
  );
}

export default ProdutoVendaRotinaAjuda;
