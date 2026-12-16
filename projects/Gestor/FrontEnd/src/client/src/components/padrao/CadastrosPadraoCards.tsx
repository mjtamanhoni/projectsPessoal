import { useNavigate } from 'react-router-dom';
import {
  Boxes,
  CopyCheck,
  DollarSign,
  Factory,
  FlaskConical,
  Layers,
  Link2,
  ListOrdered,
  Package,
  PackageOpen,
  PlusCircle,
  ShoppingCart,
  Tag,
  type LucideIcon,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface ItemPadrao {
  rota: string;
  titulo: string;
  descricao: string;
  icone: LucideIcon;
  modulos: string[];
  somenteSuperadmin?: boolean;
}

interface GrupoPadrao {
  titulo: string;
  itens: ItemPadrao[];
}

const GRUPOS: GrupoPadrao[] = [
  {
    titulo: 'Cadastros base',
    itens: [
      {
        rota: '/padrao/marcas',
        titulo: 'Marcas',
        descricao: 'Marcas usadas como base nos cadastros padrão',
        icone: Tag,
        modulos: ['Geral', 'Produção'],
      },
      {
        rota: '/padrao/classificacoes',
        titulo: 'Classificações',
        descricao: 'Classificações dos produtos de venda',
        icone: Layers,
        modulos: ['Produção', 'Delivery'],
      },
      {
        rota: '/padrao/insumos',
        titulo: 'Insumos',
        descricao: 'Matérias-primas usadas nas receitas',
        icone: Boxes,
        modulos: ['Produção'],
      },
      {
        rota: '/padrao/adicionais',
        titulo: 'Adicionais',
        descricao: 'Adicionais que podem ser oferecidos ao cliente',
        icone: PlusCircle,
        modulos: ['Produção', 'Delivery'],
      },
      {
        rota: '/padrao/custos-adicionais',
        titulo: 'Custos adicionais',
        descricao: 'Tipos de custo adicional de fabricação',
        icone: DollarSign,
        modulos: ['Produção', 'Delivery'],
      },
    ],
  },
  {
    titulo: 'Produtos',
    itens: [
      {
        rota: '/padrao/produtos-fabricados',
        titulo: 'Produtos fabricados',
        descricao: 'Produtos produzidos internamente',
        icone: Factory,
        modulos: ['Produção'],
      },
      {
        rota: '/padrao/receitas',
        titulo: 'Receitas',
        descricao: 'Insumos que compõem cada produto fabricado',
        icone: FlaskConical,
        modulos: ['Produção', 'Delivery'],
      },
      {
        rota: '/padrao/produtos-adicionais',
        titulo: 'Produtos x adicionais',
        descricao: 'Adicionais disponíveis para cada produto fabricado',
        icone: Link2,
        modulos: ['Produção', 'Delivery'],
      },
      {
        rota: '/padrao/produtos-venda',
        titulo: 'Produtos de venda',
        descricao: 'Produtos comercializados (cardápio)',
        icone: ShoppingCart,
        modulos: ['Produção', 'Delivery'],
      },
      {
        rota: '/padrao/produtos-venda-itens',
        titulo: 'Itens produto de venda',
        descricao: 'Itens que compõem cada produto de venda',
        icone: ListOrdered,
        modulos: ['Produção', 'Delivery'],
      },
    ],
  },
  {
    titulo: 'Vínculos e pacotes',
    itens: [
      {
        rota: '/padrao/adicionais-classificacoes',
        titulo: 'Adicionais x classificações',
        descricao: 'Quais adicionais podem ser usados em cada classificação',
        icone: Link2,
        modulos: ['Produção', 'Delivery'],
      },
      {
        rota: '/padrao/pacotes',
        titulo: 'Pacotes',
        descricao: 'Pacotes de cadastros base (ex.: Lanchonete)',
        icone: Package,
        modulos: ['Todos'],
      },
      {
        rota: '/padrao/pacotes-itens',
        titulo: 'Itens pacote',
        descricao: 'Vínculo entre pacotes e registros do catálogo',
        icone: PackageOpen,
        modulos: ['Todos'],
      },
    ],
  },
  {
    titulo: 'Aplicação',
    itens: [
      {
        rota: '/padrao/replicar',
        titulo: 'Replicar cadastros padrão',
        descricao: 'Aplica os cadastros padrão em uma empresa',
        icone: CopyCheck,
        modulos: ['Todos'],
        somenteSuperadmin: true,
      },
    ],
  },
];

export function CadastrosPadraoCards() {
  const navigate = useNavigate();
  const { isSuperadmin, temAcesso } = useAuth();

  const grupos = GRUPOS.map((grupo) => ({
    ...grupo,
    itens: grupo.itens.filter((item) =>
      item.somenteSuperadmin ? isSuperadmin : isSuperadmin || temAcesso(item.rota),
    ),
  })).filter((grupo) => grupo.itens.length > 0);

  if (grupos.length === 0) {
    return (
      <p className="text-sm text-text-muted">
        Nenhum cadastro padrão liberado para este usuário. Solicite ao SuperAdmin a permissão
        &quot;Cadastros Padrao&quot; em Usuário x Formulário.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      {grupos.map((grupo) => (
        <section key={grupo.titulo}>
          <h2 className="text-xs font-semibold uppercase tracking-wide text-text-muted mb-3">
            {grupo.titulo}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {grupo.itens.map((item) => {
              const Icone = item.icone;
              return (
                <button
                  key={item.rota}
                  type="button"
                  onClick={() => navigate(item.rota)}
                  className="group card p-4 flex items-start gap-4 text-left hover:border-accent-primary/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span className="p-2 rounded-lg bg-accent-primary/10 text-accent-primary group-hover:bg-accent-primary group-hover:text-text-inverse transition-colors">
                    <Icone size={22} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-text-primary">
                      {item.titulo}
                    </span>
                    <span className="block text-xs text-text-muted mt-1">{item.descricao}</span>
                    <span className="flex flex-wrap gap-1 mt-2">
                      {item.modulos.map((modulo) => (
                        <span
                          key={modulo}
                          className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-accent-primary/10 text-accent-primary"
                        >
                          {modulo}
                        </span>
                      ))}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default CadastrosPadraoCards;
