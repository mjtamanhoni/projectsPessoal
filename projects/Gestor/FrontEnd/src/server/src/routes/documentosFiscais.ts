import { Router, Request, Response } from 'express';
import http from 'http';
import https from 'https';
import axios from 'axios';
import { config } from '../config';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { horseApi } from '../services/horseApi';
import { AppError } from '../types';

const router = Router();

router.use(authMiddleware);

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const result = await horseApi.listarDocumentosFiscais(req.query as Record<string, unknown>);
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof Error && 'status' in error ? (error as { status: number }).status : 500;
    res.status(status).json({ error: error instanceof Error ? error.message : 'Erro interno' });
  }
});

router.get('/download', async (req: AuthRequest, res: Response) => {
  try {
    const dataCompetencia = String(req.query.data_competencia ?? '');
    const tipo = String(req.query.tipo ?? '');
    const nome = String(req.query.nome ?? '');
    if (!dataCompetencia || !tipo || !nome) {
      res.status(400).json({ error: 'Informe competencia, tipo e nome do arquivo' });
      return;
    }
    const upstream = await axios.get(`${config.horseApi.baseUrl}/documentosFiscais/download`, {
      params: { data_competencia: dataCompetencia, tipo, nome },
      headers: { Authorization: String(req.headers.authorization ?? '') },
      responseType: 'arraybuffer',
      timeout: 60000,
      validateStatus: (status) => status < 400,
    });
    res.set('Content-Type', String(upstream.headers['content-type'] ?? 'application/octet-stream'));
    const disposition = upstream.headers['content-disposition'];
    if (disposition) res.set('Content-Disposition', String(disposition));
    res.set('Content-Length', String(upstream.data.byteLength));
    res.send(Buffer.from(upstream.data as ArrayBuffer));
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status ?? 502;
      let message = 'Erro ao baixar documento';
      const data = error.response?.data;
      if (data instanceof ArrayBuffer) {
        try {
          const parsed = JSON.parse(Buffer.from(data).toString('utf8')) as { erro?: string; error?: string };
          message = parsed.erro || parsed.error || message;
        } catch {
          // resposta nao era JSON
        }
      } else if (data && typeof data === 'object') {
        const obj = data as Record<string, unknown>;
        message = String(obj.erro ?? obj.error ?? message);
      }
      res.status(status).json({ error: message });
      return;
    }
    res.status(502).json({ error: 'Erro ao comunicar com o servidor' });
  }
});

router.post('/enviar-email', async (req: AuthRequest, res: Response) => {
  try {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const dataCompetencia = String(body.data_competencia ?? '');
    const tipo = String(body.tipo ?? '');
    const nome = String(body.nome ?? '');
    const email = String(body.email ?? '').trim();
    const mensagem = typeof body.mensagem === 'string' ? body.mensagem : '';
    if (!dataCompetencia || !tipo || !nome) {
      res.status(400).json({ error: 'Informe competencia, tipo e nome do arquivo' });
      return;
    }
    if (!email) {
      res.status(400).json({ error: 'Informe o e-mail de destino' });
      return;
    }
    const result = await horseApi.enviarDocumentoFiscalEmail({
      data_competencia: dataCompetencia,
      tipo,
      nome,
      email,
      ...(mensagem.trim() ? { mensagem } : {}),
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof AppError ? error.status : 500;
    const message = error instanceof Error ? error.message : 'Erro interno';
    const codigo = error instanceof AppError ? error.codigo : undefined;
    res.status(status).json({ error: message, ...(codigo ? { codigo } : {}) });
  }
});

router.delete('/', async (req: AuthRequest, res: Response) => {
  try {
    const dataCompetencia = String(req.query.data_competencia ?? '');
    const tipo = String(req.query.tipo ?? '');
    const nome = String(req.query.nome ?? '');
    if (!dataCompetencia || !tipo || !nome) {
      res.status(400).json({ error: 'Informe competencia, tipo e nome do arquivo' });
      return;
    }
    const result = await horseApi.excluirDocumentoFiscal({
      data_competencia: dataCompetencia,
      tipo,
      nome,
    });
    res.json(result);
  } catch (error: unknown) {
    const status = error instanceof Error && 'status' in error ? (error as { status: number }).status : 500;
    res.status(status).json({ error: error instanceof Error ? error.message : 'Erro interno' });
  }
});

// Upload multipart: encaminha o stream direto para o Go, sem carregar em memoria.
router.post('/upload', (req: Request, res: Response) => {
  const base = new URL(config.horseApi.baseUrl);
  const proto = base.protocol === 'https:' ? https : http;
  const headers: Record<string, string> = {};
  for (const [key, val] of Object.entries(req.headers)) {
    if (val !== undefined && key !== 'host' && key !== 'connection') {
      headers[key] = Array.isArray(val) ? val.join(', ') : String(val);
    }
  }

  const proxyReq = proto.request(
    {
      protocol: base.protocol,
      hostname: base.hostname,
      port: base.port || (base.protocol === 'https:' ? 443 : 80),
      method: 'POST',
      path: '/documentosFiscais/upload',
      headers,
    },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode ?? 502, proxyRes.headers);
      proxyRes.pipe(res);
    },
  );

  proxyReq.on('error', () => {
    if (!res.headersSent) res.status(502).json({ error: 'Erro ao comunicar com o servidor' });
  });

  req.pipe(proxyReq);
});

export default router;
