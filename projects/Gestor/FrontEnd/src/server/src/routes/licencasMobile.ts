import { Router, Response } from 'express';
import { horseApi } from '../services/horseApi';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.use((req: AuthRequest, res: Response, next) => {
  if (!req.isSuperadmin) {
    res.status(403).json({ error: 'Acesso restrito a superadmin' });
    return;
  }
  next();
});

router.get('/tokens-liberados', async (_req: AuthRequest, res: Response) => {
  try {
    const result = await horseApi.listarTokensLiberadosMobile();
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof Error && 'status' in error ? (error as { status: number }).status : 500;
    res.status(status).json({ error: error instanceof Error ? error.message : 'Erro interno' });
  }
});

export default router;
