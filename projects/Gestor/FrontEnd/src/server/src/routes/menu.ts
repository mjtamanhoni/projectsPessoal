import { Router, Response } from 'express';
import { horseApi } from '../services/horseApi';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import type { EmpresaModulo, Modulo, Formulario, ModuloFormulario } from '../types';

const router = Router();

const FORMS_CADASTROS_PADRAO = new Set([
  'Cadastros Padrao',
  'Marcas Padrao',
  'Classificacoes Padrao',
  'Insumos Padrao',
  'Adicionais Padrao',
  'Adicionais x Classificacao Padrao',
  'Custos Adicionais Padrao',
  'Produtos Fabricados Padrao',
  'Receitas Padrao',
  'Produtos x Adicionais Padrao',
  'Produtos Venda Padrao',
  'Itens Produto Venda Padrao',
  'Pacotes Padrao',
  'Itens Pacote Padrao',
  'Replicar Cadastros Padrao',
]);

const formOrdem: Record<string, string[]> = {
  Producao: [
    'Dashboard Produção',
    'Insumos',
    'Compras Insumo',
    'Estoque Insumo',
    'Produtos Fabricados',
    'Receitas Ingredientes',
    'Custos Adicionais',
    'Fabricacoes',
    'Estoque Produto Fabricado',
    'Vendas Produto',
    'Encomendas',
    'Relatorio Insumos',
    'Relatorio Produtos Fabricados',
    'Relatorio Fabricacoes',
    'Relatorio Vendas Produto',
  ],
  'PONTO ELETRÔNICO': [
    'Ponto Eletrônico - Dashboard',
    'Ponto Eletrônico - Marcações',
    'Ponto Eletrônico',
    'Ponto Eletrônico - Horas Excedidas',
    'Ponto Eletrônico - Relatórios',
  ],
};

router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const empresaId = req.empresaId;
    const isSuperadmin = req.isSuperadmin ?? false;

    let empresaModulos: EmpresaModulo[] = [];
    let moduloFormularios: ModuloFormulario[] = [];
    let modulos: Modulo[] = [];
    let formularios: Formulario[] = [];

    if (isSuperadmin) {
      // Superadmin vê todos os módulos
      try { modulos = (await horseApi.listarModulos()) || []; } catch {}
      try { formularios = (await horseApi.listarFormularios()) || []; } catch {}
      try { moduloFormularios = (await horseApi.listarModuloFormularios()) || []; } catch {}
      empresaModulos = modulos.map(m => ({ empresa_id: 0, modulo_id: m.id ?? m.codigo ?? 0 }));
    } else {
      if (!empresaId) {
        res.status(400).json({ error: 'Empresa nao identificada' });
        return;
      }
      try { empresaModulos = (await horseApi.listarEmpresaModulos({ empresa_id: empresaId } as Record<string, unknown>)) || []; } catch {}
      try { moduloFormularios = (await horseApi.listarModuloFormularios()) || []; } catch {}
      try { modulos = (await horseApi.listarModulos()) || []; } catch {}
      try { formularios = (await horseApi.listarFormularios()) || []; } catch {}
    }

    const formMap = new Map<number, { nome: string; descricao: string }>();
    for (const f of formularios as Array<{ id?: number; codigo?: number; nome: string; descricao?: string }>) {
      formMap.set(f.id ?? f.codigo ?? 0, { nome: f.nome, descricao: f.descricao || '' });
    }

    const moduloMap = new Map<number, { nome: string; descricao?: string }>();
    for (const m of modulos as Array<{ id?: number; codigo?: number; nome: string; descricao?: string }>) {
      moduloMap.set(m.id ?? m.codigo ?? 0, m);
    }

    const formPorModulo = new Map<number, Array<{ id: number; nome: string; descricao: string; abertura: number }>>();
    for (const mf of moduloFormularios as Array<{ modulo_id: number; formulario_id: number; formulario_nome?: string; abertura?: number }>) {
      const mid = mf.modulo_id;
      if (!formPorModulo.has(mid)) formPorModulo.set(mid, []);
      const formId = mf.formulario_id;
      const info = formMap.get(formId);
      const formNome = mf.formulario_nome || info?.nome || 'Desconhecido';
      formPorModulo.get(mid)!.push({ id: formId, nome: formNome, descricao: info?.descricao || '', abertura: mf.abertura ?? 0 });
    }

    const result = [];
    for (const em of empresaModulos as Array<{ modulo_id: number }>) {
      const modulo = moduloMap.get(em.modulo_id);
      if (!modulo) continue;
      let forms = formPorModulo.get(em.modulo_id) || [];
      if (!isSuperadmin) {
        forms = forms.filter((f) => !FORMS_CADASTROS_PADRAO.has(f.nome));
      }
      const ordem = formOrdem[modulo.nome];
      if (ordem) {
        const ordemMap = new Map<string, number>(ordem.map((n, i) => [n, i]));
        forms = forms.sort((a, b) => {
          const oa = ordemMap.get(a.nome);
          const ob = ordemMap.get(b.nome);
          if (oa !== undefined && ob !== undefined) return oa - ob;
          if (oa !== undefined) return -1;
          if (ob !== undefined) return 1;
          return 0;
        });
      }
      if (!isSuperadmin && forms.length === 0) continue;
      result.push({
        id: em.modulo_id,
        nome: modulo.nome,
        descricao: modulo.descricao || '',
        formularios: forms,
      });
    }

    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof Error && 'status' in error ? (error as { status: number }).status : 500;
    res.status(status).json({ error: error instanceof Error ? error.message : 'Erro interno' });
  }
});

export default router;
