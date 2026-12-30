package main

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"time"

	"github.com/go-chi/chi/v5"
	chimiddleware "github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"

	"gestor-server/config"
	"gestor-server/database"
	"gestor-server/handlers"
	gestorLogger "gestor-server/logger"
	"gestor-server/middleware"
)

func main() {
	cfg := config.Load()

	if err := database.Connect(cfg); err != nil {
		log.Fatalf("Erro ao conectar ao banco: %v", err)
	}
	defer database.Close()

	middleware.SetJWTSecret(cfg.JWTSecret)

	pool := database.Pool
	middleware.SetPool(pool)

	if err := database.InitMigracoes(pool); err != nil {
		log.Fatalf("Erro ao init migrations: %v", err)
	}

	database.SeedSequences(pool)

	if err := database.SyncErpEmpresas(pool); err != nil {
		log.Printf("Aviso: não foi possível sincronizar empresas para o schema erp: %v", err)
	}

	basicCRUD := handlers.NewBasicCRUD(pool)
	erpHandler := handlers.NewErpHandler(pool)
	padraoHandler := handlers.NewPadraoHandler(pool)
	financeiro := &handlers.FinanceiroHandler{Pool: pool, BasicCRUD: basicCRUD}
	horasHandler := &handlers.HorasHandler{Pool: pool, BasicCRUD: basicCRUD}
	pontoHandler := &handlers.PontoHandler{Pool: pool, BasicCRUD: basicCRUD}
	producao := &handlers.ProducaoHandler{Pool: pool, BasicCRUD: basicCRUD}
	loginHandler := &handlers.LoginHandler{Pool: pool}
	relatorioIA := &handlers.RelatorioIAHandler{Pool: pool}
	testPage := &handlers.TestPageHandler{Pool: pool, Cfg: cfg}
	apkHandler := handlers.NewAPKHandler(cfg.APKDir)
	licencaTitulosPagar := handlers.NewLicencaTitulosPagarHandler(
		pool,
		cfg.LicencaTitulosPagarPrivateKeyFile,
		cfg.LicencaTitulosPagarKeyID,
	)
	licencaReceitas := handlers.NewLicencaReceitasHandler(
		pool,
		cfg.LicencaReceitasPrivateKeyFile,
		cfg.LicencaReceitasKeyID,
	)
	licencaMobile := handlers.NewLicencaMobileHandler(pool)
	documentosFiscais := handlers.NewDocumentosFiscaisHandler(pool)
	mensagemHandler := handlers.NewMensagemHandler(pool)
	agendamentoHandler := handlers.NewAgendamentoHandler(pool)
	perfilHandler := handlers.NewPerfilHandler(pool)
	regiaoEntrega := &handlers.RegiaoEntregaHandler{Pool: pool}
	logStore := gestorLogger.New(filepath.Join(cfg.DataDir, "logs"))
	go func() {
		logStore.CleanOldLogs()
		for range time.Tick(24 * time.Hour) {
			logStore.CleanOldLogs()
		}
	}()
	r := chi.NewRouter()

	r.Use(chimiddleware.Recoverer)
	r.Use(middleware.RequestLogger(logStore))
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins:   []string{"*"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Accept", "Authorization", "Content-Type", "X-CSRF-Token"},
		ExposedHeaders:   []string{"Link"},
		AllowCredentials: true,
		MaxAge:           300,
	}))

	// Public routes
	r.Get("/usuario/login", loginHandler.Login)
	r.Post("/usuario/login", loginHandler.Login)
	r.Post("/usuario/redefinirSenha", basicCRUD.UsuarioRedefinirSenhaPublico)
	r.Post("/usuario/primeiroAcesso", basicCRUD.PrimeiroAcesso)
	r.Post("/pontoApp/cadastro", pontoHandler.PontoAppCadastro)
	r.Get("/empresaPublic", basicCRUD.EmpresaListarPublico)
	r.Get("/geocode/reverse", regiaoEntrega.ReverseGeocode)
	r.Get("/clientePublico", basicCRUD.ClientePublicoBuscar)
	r.Post("/clientePublico", basicCRUD.ClientePublicoCriar)
	r.Get("/clientePublicoPorDocumento", basicCRUD.ClientePublicoBuscarPorDocumento)
	r.Get("/produtoFabricadoPublico", producao.ProdutoFabricadoListarPublico)
	r.Get("/produtoVendaPublico", producao.ProdutoVendaListarPublico)
	r.Get("/encomendaPublico", producao.EncomendaPublicoListar)
	r.Post("/encomendaPublico", producao.EncomendaPublicoCriar)
	r.Post("/encomendaPublico/cancelar", producao.EncomendaPublicoCancelar)
	r.Post("/encomendaPublico/itens", producao.EncomendaPublicoItensAtualizar)
	r.Post("/encomendaPublico/formaPagamento", producao.EncomendaPublicoAtualizarFormaPagamento)
	r.Post("/encomendaPublico/enderecoEntrega", producao.EncomendaPublicoSalvarEnderecoEntrega)
	r.Get("/encomendaPublico/pagamentos", producao.EncomendaPublicoListarPagamentos)
	r.Post("/encomendaPublico/pagamentos", producao.EncomendaPublicoSalvarPagamentos)
	r.Post("/encomendaPublico/avaliar", producao.EncomendaPublicoAvaliar)
	r.Get("/encomendaPublico/avaliacao", producao.EncomendaPublicoObterAvaliacao)
	r.Get("/formaPagamentoPublico", producao.FormaPagamentoPublicoListar)
	r.Get("/bandeiraCartaoPublico", basicCRUD.BandeiraCartaoPublicoListar)
	r.Get("/apk/versao", apkHandler.VersaoPublico)
	r.Get("/apk/{filename}", apkHandler.Download)
	r.Get("/test", testPage.TestPage)
	r.Get("/health", testPage.HealthCheck)
	r.Get("/cep/{cep}", func(w http.ResponseWriter, r *http.Request) {
		cep := strings.ReplaceAll(chi.URLParam(r, "cep"), "-", "")
		if len(cep) != 8 {
			handlers.JsonError(w, "CEP deve conter 8 dígitos", http.StatusBadRequest)
			return
		}
		resp, err := http.Get("https://viacep.com.br/ws/" + cep + "/json/")
		if err != nil {
			handlers.JsonError(w, "Erro ao consultar CEP", http.StatusBadGateway)
			return
		}
		defer resp.Body.Close()
		body, err := io.ReadAll(resp.Body)
		if err != nil {
			handlers.JsonError(w, "Erro ao ler resposta", http.StatusBadGateway)
			return
		}
		var result map[string]interface{}
		if err := json.Unmarshal(body, &result); err != nil {
			handlers.JsonError(w, "Erro ao processar resposta", http.StatusBadGateway)
			return
		}
		if isError, ok := result["erro"].(bool); ok && isError {
			handlers.JsonError(w, "CEP não encontrado", http.StatusNotFound)
			return
		}
		handlers.JsonSuccess(w, result)
	})
	r.Get("/logs/json", func(w http.ResponseWriter, r *http.Request) {
		anoMes := r.URL.Query().Get("mes")
		if anoMes == "" {
			handlers.JsonError(w, "Parâmetro 'mes' é obrigatório (formato YYYYMM)", http.StatusBadRequest)
			return
		}
		statusStr := r.URL.Query().Get("status")
		empresaStr := r.URL.Query().Get("empresa_id")
		metodoStr := r.URL.Query().Get("metodo")

		data, err := logStore.ReadLog(anoMes, empresaStr)
		if err != nil {
			handlers.JsonError(w, "Arquivo de log não encontrado: "+anoMes, http.StatusNotFound)
			return
		}

		dates := make([]string, 0, len(data))
		for d := range data {
			dates = append(dates, d)
		}
		sort.Sort(sort.Reverse(sort.StringSlice(dates)))

		var statusFilter int
		if statusStr != "" {
			statusFilter, _ = strconv.Atoi(statusStr)
		}
		var empresaFilter int
		if empresaStr != "" {
			empresaFilter, _ = strconv.Atoi(empresaStr)
		}

		sorted := make([]map[string]interface{}, 0, len(dates))
		for _, date := range dates {
			entries := data[date]
			if statusFilter > 0 || empresaFilter > 0 || metodoStr != "" {
				filtered := make([]gestorLogger.LogEntry, 0, len(entries))
				for _, e := range entries {
					if statusFilter > 0 && e.Status != statusFilter {
						continue
					}
					if empresaFilter > 0 && e.EmpresaID != empresaFilter {
						continue
					}
					if metodoStr != "" && !strings.EqualFold(e.Metodo, metodoStr) {
						continue
					}
					filtered = append(filtered, e)
				}
				if len(filtered) == 0 {
					continue
				}
				entries = filtered
			}
			sorted = append(sorted, map[string]interface{}{
				"data": date,
				"logs": entries,
			})
		}
		handlers.JsonSuccess(w, sorted)
	})
	r.Get("/logs", func(w http.ResponseWriter, r *http.Request) {
		anoMes := r.URL.Query().Get("mes")
		if anoMes == "" {
			anoMes = time.Now().Format("200601")
		}

		months, _ := logStore.ListMonths()

		w.Header().Set("Content-Type", "text/html; charset=utf-8")

		fmt.Fprint(w, `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Logs do Sistema</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:system-ui,-apple-system,sans-serif; background:#0f172a; color:#e2e8f0; padding:20px; }
  h1 { font-size:1.5rem; margin-bottom:16px; color:#f8fafc; }
  .filtros { display:flex; gap:12px; flex-wrap:wrap; align-items:end; margin-bottom:16px; }
  .filtros label { font-size:.8rem; color:#94a3b8; display:flex; flex-direction:column; gap:4px; }
  .filtros select, .filtros input { padding:6px 10px; border:1px solid #334155; border-radius:6px; background:#1e293b; color:#e2e8f0; font-size:.875rem; }
  .filtros button { padding:6px 16px; border:none; border-radius:6px; background:#3b82f6; color:#fff; font-size:.875rem; cursor:pointer; }
  .filtros button:hover { background:#2563eb; }
  .loading { text-align:center; padding:40px; color:#64748b; }
  .tabela { width:100%; border-collapse:collapse; font-size:.8rem; }
  .tabela th { text-align:left; padding:8px 10px; border-bottom:2px solid #334155; color:#94a3b8; font-weight:600; white-space:nowrap; }
  .tabela td { padding:6px 10px; border-bottom:1px solid #1e293b; white-space:nowrap; text-align:left; }
  .tabela tr:hover td { background:#1e293b; }
  .status { font-weight:600; padding:2px 8px; border-radius:4px; }
  .status-2xx { color:#22c55e; }
  .status-3xx { color:#3b82f6; }
  .status-4xx { color:#f59e0b; }
  .status-5xx { color:#ef4444; }
  .metodo { font-weight:600; color:#a78bfa; }
  .metodo.GET { color:#22c55e; }
  .metodo.POST { color:#3b82f6; }
  .metodo.PUT { color:#f59e0b; }
  .metodo.DELETE { color:#ef4444; }
  .rota { color:#e2e8f0; font-family:monospace; }
  .msg { max-width:400px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:#94a3b8; }
  .data-label { color:#64748b; font-size:.75rem; white-space:nowrap; }
  .data-group { margin-bottom:8px; }
  .data-header { font-size:.85rem; font-weight:600; color:#f8fafc; padding:10px; background:#1e293b; border-radius:6px; margin-bottom:0; }
  .vazio { text-align:center; padding:40px; color:#64748b; }
  .badge { display:inline-block; background:#334155; color:#94a3b8; padding:2px 8px; border-radius:4px; font-size:.75rem; }
  .log-row { cursor:pointer; }
  .log-details-row { display:none; }
  .log-row.expanded + .log-details-row { display:table-row; }
  .log-details { padding:8px 10px; background:#1e293b; border-radius:6px; }
  .detail-label { font-size:.7rem; color:#94a3b8; margin:4px 0 2px; text-transform:uppercase; letter-spacing:.5px; }
  .detail-json { background:#0f172a; color:#a78bfa; padding:6px 8px; border-radius:4px; font-size:.75rem; margin:2px 0 6px; white-space:pre-wrap; word-break:break-all; max-height:120px; overflow:auto; }
  .detail-sql { background:#0f172a; padding:6px 8px; border-radius:4px; font-size:.75rem; margin:2px 0 4px; white-space:pre-wrap; word-break:break-all; max-height:80px; overflow:auto; }
  .detail-sql.select { color:#22c55e; border-left:3px solid #22c55e; }
  .detail-sql.insert { color:#3b82f6; border-left:3px solid #3b82f6; }
  .detail-sql.update { color:#f59e0b; border-left:3px solid #f59e0b; }
  .detail-sql.delete { color:#ef4444; border-left:3px solid #ef4444; }
  .refresh { margin-left:auto; }
  @media(max-width:768px) { .filtros { flex-direction:column; } .msg { max-width:200px; } }
</style>
</head>
<body>
<h1>Logs do Sistema</h1>
<div class="filtros">
  <label>Mês
    <select id="filtro-mes">`)

		for _, m := range months {
			selected := ""
			if m == anoMes {
				selected = " selected"
			}
			fmt.Fprintf(w, "<option value=\"%s\"%s>%s</option>", m, selected, m)
		}

		fmt.Fprint(w, `</select></label>
  <label>Método
    <select id="filtro-metodo">
      <option value="">Todos</option>
      <option value="GET">GET</option>
      <option value="POST">POST</option>
      <option value="PUT">PUT</option>
      <option value="DELETE">DELETE</option>
    </select></label>
  <label>Status HTTP
    <select id="filtro-status">
      <option value="">Todos</option>
      <option value="200">200</option>
      <option value="201">201</option>
      <option value="204">204</option>
      <option value="301">301</option>
      <option value="302">302</option>
      <option value="400">400</option>
      <option value="401">401</option>
      <option value="403">403</option>
      <option value="404">404</option>
      <option value="422">422</option>
      <option value="500">500</option>
    </select></label>
  <label>Empresa ID
    <input type="number" id="filtro-empresa" placeholder="Todas" min="0"></label>
  <button onclick="carregar()">Filtrar</button>
  <button class="refresh" onclick="carregar()">Atualizar</button>
</div>
<div id="resultado" class="loading">Carregando...</div>
<script>
function esc(s) { return (s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
const params = new URLSearchParams(location.search);
if (params.get("status")) document.getElementById("filtro-status").value = params.get("status");
if (params.get("empresa_id")) document.getElementById("filtro-empresa").value = params.get("empresa_id");
if (params.get("metodo")) document.getElementById("filtro-metodo").value = params.get("metodo");

async function carregar() {
  const mes = document.getElementById("filtro-mes").value;
  const metodo = document.getElementById("filtro-metodo").value;
  const status = document.getElementById("filtro-status").value;
  const empresa = document.getElementById("filtro-empresa").value;
  const url = new URL("/logs/json", location.origin);
  url.searchParams.set("mes", mes);
  if (metodo) url.searchParams.set("metodo", metodo);
  if (status) url.searchParams.set("status", status);
  if (empresa) url.searchParams.set("empresa_id", empresa);
  const div = document.getElementById("resultado");
  div.innerHTML = '<div class="loading">Carregando...</div>';
  try {
    const resp = await fetch(url);
    const json = await resp.json();
    if (json && json.erro) { div.innerHTML = '<div class="vazio">Erro: ' + json.erro + '</div>'; return; }
    const data = json;
    if (!data || data.length === 0) { div.innerHTML = '<div class="vazio">Nenhum registro encontrado.</div>'; return; }
    let html = '';
    data.forEach(dia => {
      html += '<div class="data-group"><div class="data-header">' + dia.data + ' (' + dia.logs.length + ' req)</div>';
      html += '<table class="tabela"><thead><tr><th>Hora</th><th>Método</th><th>Rota</th><th>Status</th><th>Mensagem</th><th>Emp</th><th>Usuário</th><th>Duração</th></tr></thead><tbody>';
      dia.logs.forEach(e => {
        const stCls = e.status >= 500 ? 'status-5xx' : e.status >= 400 ? 'status-4xx' : e.status >= 300 ? 'status-3xx' : 'status-2xx';
	  const details = [];
	  if (e.jsonRecebido) details.push('<div class="detail-label">Recebido</div><pre class="detail-json">' + esc(e.jsonRecebido) + '</pre>');
	  if (e.jsonRetornado) details.push('<div class="detail-label">Retornado</div><pre class="detail-json">' + esc(e.jsonRetornado) + '</pre>');
	  if (e.scripts && e.scripts.length) {
	    details.push('<div class="detail-label">Scripts</div>');
	    e.scripts.forEach(s => {
	      const key = Object.keys(s)[0];
	      details.push('<pre class="detail-sql ' + key + '">' + esc(s[key]) + '</pre>');
	    });
	  }
	  const detailHtml = details.length ? '<div class="log-details">' + details.join('') + '</div>' : '';
	  html += '<tr class="log-row" onclick="this.classList.toggle(\'expanded\')"><td class="data-label">' + e.hora + '</td><td class="metodo ' + e.metodo + '">' + e.metodo + '</td><td class="rota">' + e.rota + '</td><td><span class="status ' + stCls + '">' + e.status + '</span></td><td class="msg" title="' + esc(e.mensagem) + '">' + e.mensagem + '</td><td><span class="badge">' + e.empresa_id + '</span></td><td><span class="badge">' + e.usuario_id + '</span></td><td class="data-label">' + e.duracao_ms + 'ms</td></tr><tr class="log-details-row"><td colspan="8">' + detailHtml + '</td></tr>';
      });
      html += '</tbody></table></div>';
    });
    div.innerHTML = html;
  } catch(e) {
    div.innerHTML = '<div class="vazio">Erro ao carregar: ' + (e.message || e) + '</div>';
  }
}
carregar();
</script>
</body>
</html>`)
	})
	// Uploads estáticos (fotos de produtos)
	uploadsDir := cfg.FotosDir
	os.MkdirAll(uploadsDir, 0755)
	r.Handle("/uploads/*", http.StripPrefix("/uploads/", http.FileServer(http.Dir(uploadsDir))))

	// Licenciamento offline do APK Titulos a Pagar (endpoint publico do aparelho)
	r.Post("/licencaTitulosPagar/dispositivos/sincronizar", licencaTitulosPagar.SincronizarDispositivo)
	r.Post("/licencaTitulosPagar/dispositivos/confirmar", licencaTitulosPagar.ConfirmarEntregaDispositivo)

	// Licenciamento offline do APK Receitas Offline (endpoint publico do aparelho)
	r.Post("/licencaReceitas/dispositivos/sincronizar", licencaReceitas.SincronizarDispositivo)
	r.Post("/licencaReceitas/dispositivos/confirmar", licencaReceitas.ConfirmarEntregaDispositivo)

	// JWT-protected routes
	r.Group(func(r chi.Router) {
		r.Use(middleware.JWTAuth)

		// Usuario
		r.Get("/usuario", basicCRUD.UsuarioListar)
		r.Post("/usuario", basicCRUD.UsuarioAtualizar)
		r.Put("/usuario", basicCRUD.UsuarioAtualizar)
		r.Delete("/usuario", basicCRUD.UsuarioExcluir)
		r.Put("/usuario/alterarSenha", basicCRUD.UsuarioAlterarSenha)
		r.Put("/usuario/alterarPin", basicCRUD.UsuarioAlterarPin)
		r.Put("/usuario/adminRedefinirSenha", basicCRUD.UsuarioAdminRedefinirSenha)
		r.Put("/usuario/adminRedefinirPin", basicCRUD.UsuarioAdminRedefinirPin)
		r.Post("/usuario/trocarEmpresa", loginHandler.TrocarEmpresa)

		// Perfil do usuario logado
		r.Get("/perfil", perfilHandler.Obter)
		r.Put("/perfil", perfilHandler.Atualizar)
		r.Post("/perfil/avatar", perfilHandler.SalvarAvatar)

		// Fornecedor
		r.Get("/fornecedor", basicCRUD.FornecedorListar)
		r.Post("/fornecedor", basicCRUD.FornecedorAtualizar)
		r.Delete("/fornecedor", basicCRUD.FornecedorExcluir)

		// Cliente
		r.Get("/cliente", basicCRUD.ClienteListar)
		r.Post("/cliente", basicCRUD.ClienteAtualizar)
		r.Delete("/cliente", basicCRUD.ClienteExcluir)

		// ERP
		r.Get("/erp/lookups", erpHandler.Lookups)
		r.Get("/erp/pessoas", erpHandler.PessoasListar)
		r.Post("/erp/pessoas", erpHandler.PessoaSalvar)
		r.Get("/erp/pessoas/{id}", erpHandler.PessoaObter)
		r.Put("/erp/pessoas/{id}", erpHandler.PessoaSalvar)
		r.Delete("/erp/pessoas/{id}", erpHandler.PessoaExcluir)
		r.Get("/erp/clientes", erpHandler.ClientesListar)
		r.Post("/erp/clientes", erpHandler.ClienteSalvar)
		r.Get("/erp/clientes/{id}", erpHandler.ClienteObter)
		r.Put("/erp/clientes/{id}", erpHandler.ClienteSalvar)
		r.Delete("/erp/clientes/{id}", erpHandler.ClienteExcluir)
		r.Get("/erp/fornecedores", erpHandler.FornecedoresListar)
		r.Post("/erp/fornecedores", erpHandler.FornecedorSalvar)
		r.Get("/erp/fornecedores/{id}", erpHandler.FornecedorObter)
		r.Put("/erp/fornecedores/{id}", erpHandler.FornecedorSalvar)
		r.Delete("/erp/fornecedores/{id}", erpHandler.FornecedorExcluir)
		r.Get("/erp/{tabela}", erpHandler.Listar)
		r.Post("/erp/{tabela}", erpHandler.Salvar)
		r.Get("/erp/{tabela}/{id}", erpHandler.Obter)
		r.Put("/erp/{tabela}/{id}", erpHandler.Salvar)
		r.Delete("/erp/{tabela}/{id}", erpHandler.Excluir)

		// Categoria Pagar
		r.Get("/categoriaPagar", basicCRUD.CategoriaPagarListar)
		r.Post("/categoriaPagar", basicCRUD.CategoriaPagarAtualizar)
		r.Delete("/categoriaPagar", basicCRUD.CategoriaPagarExcluir)

		// Categoria Receber
		r.Get("/categoriaReceber", basicCRUD.CategoriaReceberListar)
		r.Post("/categoriaReceber", basicCRUD.CategoriaReceberAtualizar)
		r.Delete("/categoriaReceber", basicCRUD.CategoriaReceberExcluir)

		// Contas Pagar
		r.Get("/contasPagar", financeiro.ContasPagarListar)
		r.Post("/contasPagar", financeiro.ContasPagarAtualizar)
		r.Delete("/contasPagar", financeiro.ContasPagarExcluir)
		r.Put("/contasPagar/pagar", financeiro.ContasPagarPagar)
		r.Put("/contasPagar/estornar", financeiro.ContasPagarEstornar)

		// Titulos a Pagar
		r.Get("/titulosPagar", financeiro.TitulosPagarListar)
		r.Post("/titulosPagar", financeiro.TitulosPagarAtualizar)
		r.Delete("/titulosPagar", financeiro.TitulosPagarExcluir)
		r.Post("/titulosPagar/baixaTotal", financeiro.TitulosPagarBaixaTotal)

		// Pagamentos Efetuados
		r.Get("/pagamentosEfetuados", financeiro.PagamentosEfetuadosListar)
		r.Post("/pagamentosEfetuados", financeiro.PagamentosEfetuadosSalvar)
		r.Delete("/pagamentosEfetuados", financeiro.PagamentosEfetuadosExcluir)

		// Contas Receber
		r.Get("/contasReceber", financeiro.ContasReceberListar)
		r.Post("/contasReceber", financeiro.ContasReceberAtualizar)
		r.Delete("/contasReceber", financeiro.ContasReceberExcluir)
		r.Put("/contasReceber/receber", financeiro.ContasReceberReceber)
		r.Put("/contasReceber/estornar", financeiro.ContasReceberEstornar)

		// Servico
		r.Get("/servico", basicCRUD.ServicoListar)
		r.Post("/servico", basicCRUD.ServicoAtualizar)
		r.Delete("/servico", basicCRUD.ServicoExcluir)

		// Horas Trabalhadas
		r.Get("/horasTrabalhadas", horasHandler.HorasTrabalhadasListar)
		r.Post("/horasTrabalhadas", horasHandler.HorasTrabalhadasAtualizar)
		r.Delete("/horasTrabalhadas", horasHandler.HorasTrabalhadasExcluir)

		// Horas Abatidas
		r.Get("/horasAbatidas", horasHandler.HorasAbatidasListar)
		r.Post("/horasAbatidas", horasHandler.HorasAbatidasAtualizar)
		r.Delete("/horasAbatidas", horasHandler.HorasAbatidasExcluir)

		// Horas Excedidas
		r.Get("/horasExcedidas", horasHandler.HorasExcedidasListar)
		r.Post("/horasExcedidas", horasHandler.HorasExcedidasAtualizar)
		r.Post("/horasExcedidas/ajuste", horasHandler.HorasExcedidasAjustar)
		r.Delete("/horasExcedidas", horasHandler.HorasExcedidasExcluir)

		// Ponto Eletronico
		r.Get("/pontoLancamentos", pontoHandler.PontoLancamentosListar)
		r.Post("/pontoLancamentos", pontoHandler.PontoLancamentosSalvar)
		r.Delete("/pontoLancamentos", pontoHandler.PontoLancamentosExcluir)
		r.Get("/pontoResumo", pontoHandler.PontoResumo)
		r.Get("/pontoProximo", pontoHandler.PontoProximo)
		r.Post("/pontoExcedentes", pontoHandler.PontoExcedentesSalvar)
		r.Delete("/pontoExcedentes", pontoHandler.PontoExcedentesExcluir)
		r.Get("/pontoDashboard", pontoHandler.PontoDashboard)

		// Ponto Eletronico - App mobile (marcacao pelo proprio usuario)
		r.Get("/pontoApp/perfil", pontoHandler.PontoAppPerfil)
		r.Put("/pontoApp/perfil", pontoHandler.PontoAppPerfilAtualizar)
		r.Get("/pontoApp/status", pontoHandler.PontoAppStatus)
		r.Get("/pontoApp/lancamentos", pontoHandler.PontoAppLancamentos)
		r.Post("/pontoApp/ponto", pontoHandler.PontoAppPonto)

		// Relatorio IA (consultas em linguagem natural - somente leitura)
		r.Post("/relatorio-ia/consulta", relatorioIA.Consulta)
		r.Get("/relatorio-ia/conversas", relatorioIA.ConversasListar)
		r.Post("/relatorio-ia/conversas", relatorioIA.ConversaCriar)
		r.Get("/relatorio-ia/conversaMensagens", relatorioIA.MensagensListar)
		r.Post("/relatorio-ia/mensagem", relatorioIA.MensagemSalvar)
		r.Delete("/relatorio-ia/conversa", relatorioIA.ConversaExcluir)
		r.Get("/relatorio-ia/quota", relatorioIA.Quota)
		r.Get("/relatorio-ia/llm-config", relatorioIA.LLMConfigGet)
		r.Put("/relatorio-ia/llm-config", relatorioIA.LLMConfigSalvar)
		r.Get("/relatorio-ia/llm-key", relatorioIA.LLMKeyGet)
		r.Get("/relatorio-ia/schema", relatorioIA.Schema)

		// Dashboard
		r.Get("/dashboard", financeiro.DashboardListar)
		r.Get("/horasDashboard", horasHandler.HorasDashboardListar)
		r.Get("/producaoDashboard", producao.ProducaoDashboardListar)

		// Formulario
		r.Get("/formulario", basicCRUD.FormularioListar)
		r.Post("/formulario", basicCRUD.FormularioAtualizar)
		r.Delete("/formulario", basicCRUD.FormularioExcluir)

		// Usuario Formulario
		r.Get("/usuarioFormulario", basicCRUD.UsuarioFormularioListar)
		r.Post("/usuarioFormulario", basicCRUD.UsuarioFormularioAtualizar)
		r.Delete("/usuarioFormulario", basicCRUD.UsuarioFormularioExcluir)

		// Permissao
		r.Get("/permissao", basicCRUD.PermissaoListar)

		// Usuario Formulario Permissao
		r.Get("/usuarioFormularioPermissao", basicCRUD.UsuarioFormularioPermissaoListar)
		r.Post("/usuarioFormularioPermissao", basicCRUD.UsuarioFormularioPermissaoSalvar)

		// Usuario Permissoes
		r.Get("/usuarioPermissoes", basicCRUD.UsuarioPermissoes)

		// Insumo
		r.Get("/insumo", producao.InsumoListar)
		r.Post("/insumo", producao.InsumoAtualizar)
		r.Delete("/insumo", producao.InsumoExcluir)
		r.Get("/insumoRecalcular", producao.InsumoRecalcular)

		// Compra Insumo
		r.Get("/compraInsumo", producao.CompraInsumoListar)
		r.Post("/compraInsumo", producao.CompraInsumoAtualizar)
		r.Delete("/compraInsumo", producao.CompraInsumoExcluir)

		// Produto Fabricado
		r.Get("/produtoFabricado", producao.ProdutoFabricadoListar)
		r.Post("/produtoFabricado", producao.ProdutoFabricadoAtualizar)
		r.Delete("/produtoFabricado", producao.ProdutoFabricadoExcluir)

		// Foto do Produto Fabricado
		r.Post("/produtoFoto", producao.ProdutoFotoSalvar)

		// Foto do Produto de Venda
		r.Post("/produtoVendaFoto", producao.ProdutoVendaFotoSalvar)

		// Receita Ingrediente
		r.Get("/receitaIngrediente", producao.ReceitaIngredienteListar)
		r.Post("/receitaIngrediente", producao.ReceitaIngredienteAtualizar)
		r.Delete("/receitaIngrediente", producao.ReceitaIngredienteExcluir)

		// Adicional (customização de produto)
		r.Get("/adicional", producao.AdicionalListar)
		r.Post("/adicional", producao.AdicionalAtualizar)
		r.Delete("/adicional", producao.AdicionalExcluir)

		// Produto Adicional (vínculo produto -> adicionais)
		r.Get("/produtoAdicional", producao.ProdutoAdicionalListar)
		r.Post("/produtoAdicional", producao.ProdutoAdicionalAtualizar)
		r.Delete("/produtoAdicional", producao.ProdutoAdicionalExcluir)

		// Adicional Classificacao (vínculo adicional -> classificações)
		r.Get("/adicionalClassificacao", producao.AdicionalClassificacaoListar)
		r.Post("/adicionalClassificacao", producao.AdicionalClassificacaoAtualizar)
		r.Delete("/adicionalClassificacao", producao.AdicionalClassificacaoExcluir)

		// Produto de Venda (produto comercializável com itens removíveis/adicionáveis)
		r.Get("/produtoVenda", producao.ProdutoVendaListar)
		r.Post("/produtoVenda", producao.ProdutoVendaAtualizar)
		r.Delete("/produtoVenda", producao.ProdutoVendaExcluir)

		// Item do Produto de Venda (receita comercial)
		r.Get("/produtoVendaItem", producao.ProdutoVendaItemListar)
		r.Post("/produtoVendaItem", producao.ProdutoVendaItemAtualizar)
		r.Delete("/produtoVendaItem", producao.ProdutoVendaItemExcluir)

		// Custo Adicional Tipo
		r.Get("/custoAdicionalTipo", producao.CustoAdicionalTipoListar)
		r.Post("/custoAdicionalTipo", producao.CustoAdicionalTipoAtualizar)
		r.Delete("/custoAdicionalTipo", producao.CustoAdicionalTipoExcluir)

		// Fabricacao
		r.Get("/fabricacao", producao.FabricacaoListar)
		r.Post("/fabricacao", producao.FabricacaoAtualizar)
		r.Delete("/fabricacao", producao.FabricacaoExcluir)

		// Venda Produto
		r.Get("/vendaProduto", producao.VendaProdutoListar)
		r.Post("/vendaProduto", producao.VendaProdutoAtualizar)
		r.Delete("/vendaProduto", producao.VendaProdutoExcluir)
		r.Put("/vendaProduto/receber", producao.VendaProdutoReceber)

		// Encomenda
		r.Get("/encomenda", producao.EncomendaListar)
		r.Get("/encomenda/count", producao.EncomendaCount)
		r.Post("/encomenda", producao.EncomendaAtualizar)
		r.Delete("/encomenda", producao.EncomendaExcluir)
		r.Post("/encomenda/gerarVenda", producao.EncomendaGerarVenda)

		// Fabricacao Custo Adicional
		r.Get("/fabricacaoCustoAdicional", producao.FabricacaoCustoAdicionalListar)
		r.Post("/fabricacaoCustoAdicional", producao.FabricacaoCustoAdicionalAtualizar)
		r.Delete("/fabricacaoCustoAdicional", producao.FabricacaoCustoAdicionalExcluir)

		// Lancamento Automatico Config
		r.Get("/lancamentoAutomaticoConfig", producao.LancamentoAutomaticoConfigListar)
		r.Post("/lancamentoAutomaticoConfig", producao.LancamentoAutomaticoConfigSalvar)
		r.Delete("/lancamentoAutomaticoConfig", producao.LancamentoAutomaticoConfigExcluir)

		// Estoque Insumo
		r.Get("/estoqueInsumo", producao.EstoqueInsumoListar)
		r.Post("/estoqueInsumo", producao.EstoqueInsumoAtualizar)
		r.Delete("/estoqueInsumo", producao.EstoqueInsumoExcluir)

		// Estoque Produto Fabricado
		r.Get("/estoqueProdutoFabricado", producao.EstoqueProdutoFabricadoListar)
		r.Post("/estoqueProdutoFabricado", producao.EstoqueProdutoFabricadoAtualizar)
		r.Delete("/estoqueProdutoFabricado", producao.EstoqueProdutoFabricadoExcluir)

		// Modulo
		r.Get("/modulo", basicCRUD.ModuloListar)
		r.Post("/modulo", basicCRUD.ModuloAtualizar)
		r.Delete("/modulo", basicCRUD.ModuloExcluir)

		// Modulo Formulario
		r.Get("/moduloFormulario", basicCRUD.ModuloFormularioListar)
		r.Post("/moduloFormulario", basicCRUD.ModuloFormularioSalvar)
		r.Delete("/moduloFormulario", basicCRUD.ModuloFormularioExcluir)

		// Empresa Modulo
		r.Get("/empresaModulo", basicCRUD.EmpresaModuloListar)
		r.Post("/empresaModulo", basicCRUD.EmpresaModuloSalvar)
		r.Delete("/empresaModulo", basicCRUD.EmpresaModuloExcluir)

		// Empresa
		r.Get("/empresa", basicCRUD.EmpresaListar)
		r.Post("/empresa", basicCRUD.EmpresaAtualizar)
		r.Put("/empresa", basicCRUD.EmpresaAtualizar)
		r.Delete("/empresa", basicCRUD.EmpresaExcluir)
		r.Post("/empresa/is-open", basicCRUD.EmpresaToggleIsOpen)
		r.Post("/empresa/token", basicCRUD.EmpresaGerarToken)
		r.Post("/empresa/token/revogar", basicCRUD.EmpresaRevogarToken)
		r.Post("/empresa/status", basicCRUD.EmpresaAlterarStatus)
		r.Post("/empresa/logomarca", basicCRUD.EmpresaLogomarcaSalvar)
		r.Post("/empresa/limpar-dados", basicCRUD.EmpresaLimparDados)
		r.Post("/empresa/atualizar-sequencias", basicCRUD.EmpresaAtualizarSequencias)

		// Regiao de Entrega
		r.Get("/regiaoEntrega", regiaoEntrega.Listar)
		r.Post("/regiaoEntrega", regiaoEntrega.Adicionar)
		r.Post("/regiaoEntrega/lote", regiaoEntrega.SalvarLote)
		r.Delete("/regiaoEntrega", regiaoEntrega.Excluir)

		// Marca
		r.Get("/marca", basicCRUD.MarcaListar)
		r.Post("/marca", basicCRUD.MarcaAtualizar)
		r.Delete("/marca", basicCRUD.MarcaExcluir)

		// Bandeira Cartao
		r.Get("/bandeiraCartao", basicCRUD.BandeiraCartaoListar)
		r.Post("/bandeiraCartao", basicCRUD.BandeiraCartaoAtualizar)
		r.Delete("/bandeiraCartao", basicCRUD.BandeiraCartaoExcluir)

		// Produto Classificacao
		r.Get("/produtoClassificacao", basicCRUD.ProdutoClassificacaoListar)
		r.Post("/produtoClassificacao", basicCRUD.ProdutoClassificacaoAtualizar)
		r.Delete("/produtoClassificacao", basicCRUD.ProdutoClassificacaoExcluir)

		// Perda Insumo
		r.Get("/perdaInsumo", producao.PerdaInsumoListar)
		r.Post("/perdaInsumo", producao.PerdaInsumoAtualizar)
		r.Delete("/perdaInsumo", producao.PerdaInsumoExcluir)

		// Perda Produto Fabricado
		r.Get("/perdaProdutoFabricado", producao.PerdaProdutoFabricadoListar)
		r.Post("/perdaProdutoFabricado", producao.PerdaProdutoFabricadoAtualizar)
		r.Delete("/perdaProdutoFabricado", producao.PerdaProdutoFabricadoExcluir)

		// Uso Consumo
		r.Get("/usoConsumo", producao.UsoConsumoListar)
		r.Post("/usoConsumo", producao.UsoConsumoAtualizar)
		r.Delete("/usoConsumo", producao.UsoConsumoExcluir)

		// Forma Pagamento
		r.Get("/formaPagamento", basicCRUD.FormaPagamentoListar)
		r.Post("/formaPagamento", basicCRUD.FormaPagamentoAtualizar)
		r.Delete("/formaPagamento", basicCRUD.FormaPagamentoExcluir)

		// Encomenda Pagamento Multiplo
		r.Get("/encomendaPagamento", producao.EncomendaPagamentoListar)
		r.Post("/encomendaPagamento", producao.EncomendaPagamentoSalvar)
		r.Delete("/encomendaPagamento", producao.EncomendaPagamentoExcluir)

		// Condicao Pagamento
		r.Get("/condicaoPagamento", basicCRUD.CondicaoPagamentoListar)
		r.Post("/condicaoPagamento", basicCRUD.CondicaoPagamentoAtualizar)
		r.Delete("/condicaoPagamento", basicCRUD.CondicaoPagamentoExcluir)

		// Forma Pagamento x Condicao
		r.Get("/formaPagamentoCondicao", basicCRUD.FormaPagamentoCondicaoListar)
		r.Post("/formaPagamentoCondicao", basicCRUD.FormaPagamentoCondicaoSalvar)

		// Cadastros padrao (schema padrao) + replicacao
		r.Get("/padrao/aplicados", padraoHandler.AplicadosListar)
		r.Post("/padrao/replicar", padraoHandler.Replicar)
		r.Post("/padrao/produto-venda/foto", padraoHandler.ProdutoVendaFotoSalvar)
		r.Get("/padrao/{tabela}", padraoHandler.Listar)
		r.Post("/padrao/{tabela}", padraoHandler.Salvar)
		r.Delete("/padrao/{tabela}", padraoHandler.Excluir)

		// Migracoes
		r.Get("/migracoes", handlers.MigracoesListar(pool))
		r.Post("/migracoes/aplicar", handlers.MigracoesAplicar(pool))

		// APK (gerenciamento - upload/listar/excluir)
		r.Get("/apk", apkHandler.Listar)
		r.Post("/apk", apkHandler.Upload)
		r.Delete("/apk/{filename}", apkHandler.Excluir)

		// Mensagens
		r.Get("/mensagens", mensagemHandler.Listar)
		r.Post("/mensagens", mensagemHandler.Criar)
		r.Post("/mensagens/lidas", mensagemHandler.MarcarTodasLidas)
		r.Post("/mensagens/{id}/lida", mensagemHandler.MarcarLida)

		// Agendamentos (agenda pessoal)
		r.Get("/agendamentos", agendamentoHandler.Listar)
		r.Post("/agendamentos", agendamentoHandler.Criar)
		r.Get("/agendamentos/{id}", agendamentoHandler.Buscar)
		r.Put("/agendamentos/{id}", agendamentoHandler.Atualizar)
		r.Post("/agendamentos/{id}/concluir", agendamentoHandler.Concluir)
		r.Post("/agendamentos/{id}/cancelar", agendamentoHandler.Cancelar)
		r.Get("/agendamentos/{id}/comentarios", agendamentoHandler.ComentariosListar)
		r.Post("/agendamentos/{id}/comentarios", agendamentoHandler.ComentarioCriar)

		// Licencas do APK Títulos a Pagar offline
		r.Get("/licencaTitulosPagar", licencaTitulosPagar.Listar)
		r.Post("/licencaTitulosPagar", licencaTitulosPagar.Gerar)
		r.Post("/licencaTitulosPagar/revogar", licencaTitulosPagar.Revogar)
		r.Post("/licencaTitulosPagar/excluir", licencaTitulosPagar.Excluir)
		r.Get("/licencaTitulosPagar/solicitacoes", licencaTitulosPagar.ListarSolicitacoes)
		r.Get("/licencaTitulosPagar/solicitacoes/comprovante", licencaTitulosPagar.ComprovanteSolicitacao)
		r.Post("/licencaTitulosPagar/solicitacoes/pix", licencaTitulosPagar.EnviarPixSolicitacao)
		r.Post("/licencaTitulosPagar/solicitacoes/liberar", licencaTitulosPagar.LiberarSolicitacao)
		r.Post("/licencaTitulosPagar/solicitacoes/revogar", licencaTitulosPagar.RevogarSolicitacao)
		r.Post("/licencaTitulosPagar/solicitacoes/excluir", licencaTitulosPagar.ExcluirSolicitacao)

		// Licencas do APK Receitas Offline
		r.Get("/licencaReceitas", licencaReceitas.Listar)
		r.Post("/licencaReceitas", licencaReceitas.Gerar)
		r.Post("/licencaReceitas/revogar", licencaReceitas.Revogar)
		r.Post("/licencaReceitas/excluir", licencaReceitas.Excluir)
		r.Get("/licencaReceitas/solicitacoes", licencaReceitas.ListarSolicitacoes)
		r.Get("/licencaReceitas/solicitacoes/comprovante", licencaReceitas.ComprovanteSolicitacao)
		r.Post("/licencaReceitas/solicitacoes/pix", licencaReceitas.EnviarPixSolicitacao)
		r.Post("/licencaReceitas/solicitacoes/liberar", licencaReceitas.LiberarSolicitacao)
		r.Post("/licencaReceitas/solicitacoes/revogar", licencaReceitas.RevogarSolicitacao)
		r.Post("/licencaReceitas/solicitacoes/excluir", licencaReceitas.ExcluirSolicitacao)

		// Tokens liberados dos APKs mobile offline
		r.Get("/licencasMobile/tokensLiberados", licencaMobile.ListarTokensLiberados)

		// Documentos fiscais (DANFE e XML) por empresa/competencia
		r.Get("/documentosFiscais", documentosFiscais.Listar)
		r.Post("/documentosFiscais/upload", documentosFiscais.Upload)
		r.Get("/documentosFiscais/download", documentosFiscais.Download)
		r.Post("/documentosFiscais/enviar-email", documentosFiscais.EnviarEmail)
		r.Delete("/documentosFiscais", documentosFiscais.Excluir)

	})

	addr := fmt.Sprintf(":%s", cfg.ServerPort)
	log.Printf("Servidor iniciado na porta %s", cfg.ServerPort)
	if err := http.ListenAndServe(addr, r); err != nil {
		log.Fatalf("Erro ao iniciar servidor: %v", err)
	}
}
