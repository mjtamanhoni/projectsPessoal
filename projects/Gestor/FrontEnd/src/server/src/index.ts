import express from 'express';
import cors from 'cors';
import http from 'http';
import https from 'https';
import path from 'path';
import axios from 'axios';
import { config } from './config';
import { requestLogger } from './middleware/logger';
import { apiLimiter } from './middleware/rateLimit';
import authRoutes from './routes/auth';
import clientesRoutes from './routes/clientes';
import fornecedoresRoutes from './routes/fornecedores';
import categoriasRoutes from './routes/categorias';
import contasPagarRoutes from './routes/contasPagar';
import contasReceberRoutes from './routes/contasReceber';
import titulosPagarRoutes from './routes/titulosPagar';
import pagamentosEfetuadosRoutes from './routes/pagamentosEfetuados';
import dashboardRoutes from './routes/dashboard';
import settingsRoutes from './routes/settings';
import usuariosRoutes from './routes/usuarios';
import formulariosRoutes from './routes/formularios';
import usuarioFormulariosRoutes from './routes/usuarioFormularios';
import horasTrabalhadasRoutes from './routes/horasTrabalhadas';
import horasAbatidasRoutes from './routes/horasAbatidas';
import horasExcedidasRoutes from './routes/horasExcedidas';
import horasDashboardRoutes from './routes/horasDashboard';
import pontoEletronicoRoutes from './routes/pontoEletronico';
import producaoDashboardRoutes from './routes/producaoDashboard';
import servicosRoutes from './routes/servicos';
import permissoesRoutes from './routes/permissoes';
import insumosRoutes from './routes/insumos';
import marcasRoutes from './routes/marcas';
import regioesEntregaRoutes from './routes/regioes-entrega';
import bandeiraCartaoRoutes from './routes/bandeira-cartao';
import produtoClassificacaoRoutes from './routes/produto-classificacao';
import migracoesRoutes from './routes/migracoes';
import licencasRoutes from './routes/licencas';
import licencasReceitasRoutes from './routes/licencasReceitas';
import licencasMobileRoutes from './routes/licencasMobile';
import { adicionarCidadeAoCorpo } from './services/geoLocalizacao';
import mensagensRoutes from './routes/mensagens';
import agendamentosRoutes from './routes/agendamentos';
import perfilRoutes from './routes/perfil';
import perdasInsumoRoutes from './routes/perdas-insumo';
import perdasProdutoRoutes from './routes/perdas-produto';
import usoConsumoRoutes from './routes/uso-consumo';
import comprasInsumoRoutes from './routes/compras-insumo';
import produtosFabricadosRoutes from './routes/produtos-fabricados';
import receitasIngredientesRoutes from './routes/receitas-ingredientes';
import custosAdicionaisTipoRoutes from './routes/custos-adicionais-tipo';
import fabricacoesRoutes from './routes/fabricacoes';
import vendasProdutoRoutes from './routes/vendas-produto';
import encomendasRoutes from './routes/encomendas';
import fabricacaoCustosAdicionaisRoutes from './routes/fabricacao-custos-adicionais';
import estoqueInsumoRoutes from './routes/estoque-insumo';
import estoqueProdutoRoutes from './routes/estoque-produto';
import empresaRoutes from './routes/empresa';
import modulosRoutes from './routes/modulos';
import moduloFormulariosRoutes from './routes/modulo-formularios';
import empresaModulosRoutes from './routes/empresa-modulos';
import menuRoutes from './routes/menu';
import relatoriosProducaoRoutes from './routes/relatorios-producao';
import lancamentoAutomaticoConfigRoutes from './routes/lancamento-automatico-config';
import printRoutes from './routes/print';
import adicionaisRoutes from './routes/adicionais';
import adicionaisClassificacoesRoutes from './routes/adicionais-classificacoes';
import produtosAdicionaisRoutes from './routes/produtos-adicionais';
import produtosVendaRoutes from './routes/produtos-venda';
import produtosVendaItensRoutes from './routes/produtos-venda-itens';
import formasPagamentoRoutes from './routes/formas-pagamento';
import condicoesPagamentoRoutes from './routes/condicoes-pagamento';
import formasPagamentoCondicoesRoutes from './routes/formas-pagamento-condicoes';
import relatorioIaRoutes from './routes/relatorioIa';
import padraoRoutes from './routes/padrao';
import erpRoutes from './routes/erp';
import documentosFiscaisRoutes from './routes/documentosFiscais';

const app = express();

const corsOrigins = config.corsOrigin === '*' ? '*' : config.corsOrigin.split(',').map((s) => s.trim());
app.use(cors({ origin: corsOrigins }));
app.use(express.json({ limit: '10mb' }));
app.use(requestLogger);
app.use(apiLimiter);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Public APK version check (mobile app) — must be before /apk/:filename
app.get('/apk/versao', async (req, res) => {
  try {
    const upstream = await axios.get(`${config.horseApi.baseUrl}/apk/versao`, {
      params: req.query,
      timeout: 5000,
      validateStatus: (status) => status < 400,
    });
    res.json(upstream.data);
  } catch (error) {
    const status = axios.isAxiosError(error) ? (error.response?.status ?? 502) : 502;
    res.status(status).json({ error: 'Erro ao consultar versão' });
  }
});

// Public APK download (QR Code on phone)
app.get('/apk/:filename', async (req, res) => {
  const filename = encodeURIComponent(req.params.filename);
  try {
    const upstream = await axios.get(`${config.horseApi.baseUrl}/apk/${filename}`, {
      params: req.query,
      responseType: 'arraybuffer',
      timeout: 60000,
      validateStatus: (status) => status < 400,
    });
    res.set('Content-Type', 'application/vnd.android.package-archive');
    res.set('Content-Disposition', `attachment; filename="${req.params.filename}"`);
    res.send(upstream.data);
  } catch (error) {
    const status = axios.isAxiosError(error) ? (error.response?.status ?? 502) : 502;
    res.status(status).json({ error: 'APK não encontrado' });
  }
});

app.get('/api/cep/:cep', async (req, res) => {
  const cep = req.params.cep.replace(/\D/g, '');
  if (cep.length !== 8) {
    res.status(400).json({ error: 'CEP deve conter 8 dígitos' });
    return;
  }
  try {
    const upstream = await axios.get(`https://viacep.com.br/ws/${cep}/json/`, { timeout: 5000 });
    if (upstream.data?.erro) {
      res.status(404).json({ error: 'CEP não encontrado' });
      return;
    }
    res.json(upstream.data);
  } catch {
    res.status(502).json({ error: 'Erro ao consultar CEP' });
  }
});

app.get('/api/uploads/*', async (req, res) => {
  const url = req.originalUrl.replace(/^\/api\/uploads/, '');
  try {
    const headers: Record<string, string> = {};
    const ims = req.headers['if-modified-since'];
    if (ims) headers['If-Modified-Since'] = String(ims);
    const upstream = await axios.get(`${config.horseApi.baseUrl}/uploads${url}`, {
      responseType: 'arraybuffer',
      timeout: 10000,
      headers,
      validateStatus: (status) => status < 400,
    });
    if (upstream.status === 304) {
      res.status(304).end();
      return;
    }
    res.set('Content-Type', String(upstream.headers['content-type'] ?? 'application/octet-stream'));
    res.set('Content-Length', upstream.data.length);
    if (upstream.headers['last-modified']) {
      res.set('Last-Modified', String(upstream.headers['last-modified']));
    }
    res.set('Cache-Control', 'no-cache');
    res.send(upstream.data);
  } catch (error) {
    const status = axios.isAxiosError(error) ? (error.response?.status ?? 502) : 502;
    res.status(status).json({ error: 'Imagem não encontrada' });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/fornecedores', fornecedoresRoutes);
app.use('/api/categorias', categoriasRoutes);
app.use('/api/contas-pagar', contasPagarRoutes);
app.use('/api/contas-receber', contasReceberRoutes);
app.use('/api/titulos-pagar', titulosPagarRoutes);
app.use('/api/pagamentos-efetuados', pagamentosEfetuadosRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/perfil', perfilRoutes);
app.use('/api/formularios', formulariosRoutes);
app.use('/api/usuario-formularios', usuarioFormulariosRoutes);
app.use('/api/horas-trabalhadas', horasTrabalhadasRoutes);
app.use('/api/horas-abatidas', horasAbatidasRoutes);
app.use('/api/horas-excedidas', horasExcedidasRoutes);
app.use('/api/horas-dashboard', horasDashboardRoutes);
app.use('/api/ponto-eletronico', pontoEletronicoRoutes);
app.use('/api/producao-dashboard', producaoDashboardRoutes);
app.use('/api/servicos', servicosRoutes);
app.use('/api/permissoes', permissoesRoutes);
app.use('/api/insumos', insumosRoutes);
app.use('/api/marcas', marcasRoutes);
app.use('/api/regioes-entrega', regioesEntregaRoutes);
app.use('/api/bandeiras-cartao', bandeiraCartaoRoutes);
app.use('/api/produto-classificacao', produtoClassificacaoRoutes);
app.use('/api/migracoes', migracoesRoutes);

app.post('/api/licencaTitulosPagar/dispositivos/:acao', async (req, res) => {
  const acao = req.params.acao;
  if (acao !== 'sincronizar' && acao !== 'confirmar') {
    res.status(404).json({ error: 'Rota não encontrada' });
    return;
  }
  try {
    const corpo = await adicionarCidadeAoCorpo(req, req.body);
    const upstream = await axios.post(
      `${config.horseApi.baseUrl}/licencaTitulosPagar/dispositivos/${acao}`,
      corpo,
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 45000,
        maxBodyLength: Infinity,
        maxContentLength: Infinity,
      }
    );
    res.json(upstream.data);
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      res
        .status(error.response?.status ?? 502)
        .json(error.response?.data ?? { error: 'Erro ao comunicar com o servidor' });
      return;
    }
    res.status(502).json({ error: 'Erro ao comunicar com o servidor' });
  }
});

app.post('/api/licencaReceitas/dispositivos/:acao', async (req, res) => {
  const acao = req.params.acao;
  if (acao !== 'sincronizar' && acao !== 'confirmar') {
    res.status(404).json({ error: 'Rota não encontrada' });
    return;
  }
  try {
    const corpo = await adicionarCidadeAoCorpo(req, req.body);
    const upstream = await axios.post(
      `${config.horseApi.baseUrl}/licencaReceitas/dispositivos/${acao}`,
      corpo,
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 45000,
        maxBodyLength: Infinity,
        maxContentLength: Infinity,
      }
    );
    res.json(upstream.data);
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      res
        .status(error.response?.status ?? 502)
        .json(error.response?.data ?? { error: 'Erro ao comunicar com o servidor' });
      return;
    }
    res.status(502).json({ error: 'Erro ao comunicar com o servidor' });
  }
});

app.use('/api/licencaTitulosPagar', licencasRoutes);
app.use('/api/licencaReceitas', licencasReceitasRoutes);
app.use('/api/licencas-mobile', licencasMobileRoutes);
app.use('/api/mensagens', mensagensRoutes);
app.use('/api/agendamentos', agendamentosRoutes);
app.use('/api/compras-insumo', comprasInsumoRoutes);
app.use('/api/produtos-fabricados', produtosFabricadosRoutes);
app.use('/api/receitas-ingredientes', receitasIngredientesRoutes);
app.use('/api/custos-adicionais-tipo', custosAdicionaisTipoRoutes);
app.use('/api/fabricacoes', fabricacoesRoutes);
app.use('/api/vendas-produto', vendasProdutoRoutes);
app.use('/api/encomendas', encomendasRoutes);
app.use('/api/fabricacao-custos-adicionais', fabricacaoCustosAdicionaisRoutes);
app.use('/api/estoque-insumo', estoqueInsumoRoutes);
app.use('/api/estoque-produto', estoqueProdutoRoutes);
app.use('/api/empresas', empresaRoutes);
app.use('/api/modulos', modulosRoutes);
app.use('/api/modulo-formularios', moduloFormulariosRoutes);
app.use('/api/empresa-modulos', empresaModulosRoutes);
app.use('/api/auth/menu', menuRoutes);
app.use('/api/relatorios-producao', relatoriosProducaoRoutes);
app.use('/api/lancamento-automatico-config', lancamentoAutomaticoConfigRoutes);
app.use('/api/print', printRoutes);
app.use('/api/perdas-insumo', perdasInsumoRoutes);
app.use('/api/perdas-produto', perdasProdutoRoutes);
app.use('/api/uso-consumo', usoConsumoRoutes);
app.use('/api/adicionais', adicionaisRoutes);
app.use('/api/adicionais-classificacoes', adicionaisClassificacoesRoutes);
app.use('/api/produtos-adicionais', produtosAdicionaisRoutes);
app.use('/api/produtos-venda', produtosVendaRoutes);
app.use('/api/produtos-venda-itens', produtosVendaItensRoutes);
app.use('/api/formas-pagamento', formasPagamentoRoutes);
app.use('/api/condicoes-pagamento', condicoesPagamentoRoutes);
app.use('/api/formas-pagamento-condicoes', formasPagamentoCondicoesRoutes);
app.use('/api/relatorio-ia', relatorioIaRoutes);
app.use('/api/padrao', padraoRoutes);
app.use('/api/erp', erpRoutes);
app.use('/api/documentos-fiscais', documentosFiscaisRoutes);

// APK proxy (stream multipart directly to Go backend)
app.all('/api/apk*', async (req, res) => {
  const upstreamPath = req.originalUrl.replace(/^\/api\/apk/, '/apk');
  const upstreamUrl = new URL(upstreamPath, config.horseApi.baseUrl);
  const proto = upstreamUrl.protocol === 'https:' ? https : http;

  const headers: Record<string, string> = {};
  for (const [key, val] of Object.entries(req.headers)) {
    if (val !== undefined && key !== 'host' && key !== 'connection') {
      headers[key] = Array.isArray(val) ? val[0] : val;
    }
  }

  const proxyReq = proto.request(
    {
      hostname: upstreamUrl.hostname,
      port: upstreamUrl.port,
      path: upstreamPath,
      method: req.method,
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

const clientDistPath = path.resolve(__dirname, '../../client/dist');
app.use(express.static(clientDistPath));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Erro interno:', err);
  res.status(500).json({ error: 'Erro interno do servidor' });
});

app.listen(config.port, () => {
  console.log(`\n  🚀 Servidor BFF rodando em http://localhost:${config.port}`);
  console.log(`  🔗 Conectado à API Go (Servidor Go): ${config.horseApi.baseUrl}`);
  console.log(`  🌍 Ambiente: ${config.nodeEnv}\n`);
});
