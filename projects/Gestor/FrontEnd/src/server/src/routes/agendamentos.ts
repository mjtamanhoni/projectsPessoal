import { Router, Response } from 'express';
import { horseApi } from '../services/horseApi';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

function statusDoErro(error: unknown): number {
  return error instanceof Error && 'status' in error ? (error as { status: number }).status : 500;
}

function responderErro(res: Response, error: unknown) {
  res.status(statusDoErro(error)).json({ error: error instanceof Error ? error.message : 'Erro interno' });
}

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const inicio = typeof req.query.inicio === 'string' ? req.query.inicio.trim() : undefined;
    const fim = typeof req.query.fim === 'string' ? req.query.fim.trim() : undefined;
    const escopo = req.query.escopo === 'criados' ? 'criados' : 'meus';
    const result = await horseApi.listarAgendamentos({ inicio, fim, escopo });
    res.json(result);
  } catch (error: unknown) {
    responderErro(res, error);
  }
});

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const result = await horseApi.criarAgendamento(req.body ?? {});
    res.json(result);
  } catch (error: unknown) {
    responderErro(res, error);
  }
});

router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id) || id <= 0) {
      res.status(400).json({ error: 'Informe o id do agendamento' });
      return;
    }
    const result = await horseApi.buscarAgendamento(Math.trunc(id));
    res.json(result);
  } catch (error: unknown) {
    responderErro(res, error);
  }
});

router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id) || id <= 0) {
      res.status(400).json({ error: 'Informe o id do agendamento' });
      return;
    }
    const result = await horseApi.atualizarAgendamento(Math.trunc(id), req.body ?? {});
    res.json(result);
  } catch (error: unknown) {
    responderErro(res, error);
  }
});

router.post('/:id/concluir', async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id) || id <= 0) {
      res.status(400).json({ error: 'Informe o id do agendamento' });
      return;
    }
    const result = await horseApi.concluirAgendamento(Math.trunc(id));
    res.json(result);
  } catch (error: unknown) {
    responderErro(res, error);
  }
});

router.post('/:id/cancelar', async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id) || id <= 0) {
      res.status(400).json({ error: 'Informe o id do agendamento' });
      return;
    }
    const motivo = typeof req.body?.motivo === 'string' ? req.body.motivo : '';
    const result = await horseApi.cancelarAgendamento(Math.trunc(id), motivo);
    res.json(result);
  } catch (error: unknown) {
    responderErro(res, error);
  }
});

router.get('/:id/comentarios', async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id) || id <= 0) {
      res.status(400).json({ error: 'Informe o id do agendamento' });
      return;
    }
    const result = await horseApi.listarComentariosAgendamento(Math.trunc(id));
    res.json(result);
  } catch (error: unknown) {
    responderErro(res, error);
  }
});

router.post('/:id/comentarios', async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id) || id <= 0) {
      res.status(400).json({ error: 'Informe o id do agendamento' });
      return;
    }
    const comentario = String(req.body?.comentario ?? '').trim();
    if (!comentario) {
      res.status(400).json({ error: 'Informe o comentario' });
      return;
    }
    const result = await horseApi.criarComentarioAgendamento(Math.trunc(id), comentario);
    res.json(result);
  } catch (error: unknown) {
    responderErro(res, error);
  }
});

export default router;
