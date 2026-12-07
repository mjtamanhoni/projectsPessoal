package handlers

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"gestor-server/database"
	"gestor-server/middleware"
)

type AgendamentoHandler struct {
	Pool *pgxpool.Pool
}

func NewAgendamentoHandler(pool *pgxpool.Pool) *AgendamentoHandler {
	return &AgendamentoHandler{Pool: pool}
}

type agendamentoJSON struct {
	ID                 int        `json:"id"`
	EmpresaID          int        `json:"empresa_id"`
	UsuarioID          int        `json:"usuario_id"`
	UsuarioNome        string     `json:"usuario_nome"`
	CriadoPorUsuarioID int        `json:"criado_por_usuario_id"`
	CriadoPorNome      string     `json:"criado_por_nome"`
	Titulo             string     `json:"titulo"`
	Descricao          string     `json:"descricao"`
	Local              string     `json:"local"`
	Inicio             time.Time  `json:"inicio"`
	Fim                *time.Time `json:"fim"`
	DiaTodo            bool       `json:"dia_todo"`
	Situacao           int        `json:"situacao"`
	ConcluidoEm        *time.Time `json:"concluido_em"`
	CanceladoEm        *time.Time `json:"cancelado_em"`
	MotivoCancelamento string     `json:"motivo_cancelamento"`
	CreatedAt          time.Time  `json:"created_at"`
}

type agendamentoComentarioJSON struct {
	ID          int       `json:"id"`
	UsuarioID   int       `json:"usuario_id"`
	UsuarioNome string    `json:"usuario_nome"`
	Comentario  string    `json:"comentario"`
	CreatedAt   time.Time `json:"created_at"`
}

func (h *AgendamentoHandler) contexto(r *http.Request) (int, int, bool) {
	empresaID := middleware.GetEmpresaLogada(r)
	usuarioID := middleware.GetUserID(r)
	return empresaID, usuarioID, empresaID > 0 && usuarioID > 0
}

func (h *AgendamentoHandler) Listar(w http.ResponseWriter, r *http.Request) {
	empresaID, usuarioID, ok := h.contexto(r)
	if !ok {
		JsonError(w, "Sessao invalida", http.StatusUnauthorized)
		return
	}

	escopo := strings.TrimSpace(r.URL.Query().Get("escopo"))
	if escopo != "criados" {
		escopo = "meus"
	}

	inicio, fim := intervaloMes(r.URL.Query().Get("inicio"), r.URL.Query().Get("fim"))

	query := `
		SELECT a.id, a.empresa_id, a.usuario_id, COALESCE(u.nome, ''),
		       a.criado_por_usuario_id, COALESCE(c.nome, ''),
		       a.titulo, COALESCE(a.descricao, ''), COALESCE(a.local, ''),
		       a.inicio, a.fim, a.dia_todo, a.situacao,
		       a.concluido_em, a.cancelado_em, COALESCE(a.motivo_cancelamento, ''),
		       a.created_at
		  FROM public.agendamento a
		  JOIN public.usuario u ON u.empresa_id = a.empresa_id AND u.id = a.usuario_id
		  LEFT JOIN public.usuario c ON c.empresa_id = a.empresa_id AND c.id = a.criado_por_usuario_id
		 WHERE a.empresa_id = $1
		   AND a.status = 1
		   AND a.inicio >= $3
		   AND a.inicio < $4
	`
	if escopo == "criados" {
		query += ` AND a.criado_por_usuario_id = $2 AND a.usuario_id <> $2`
	} else {
		query += ` AND a.usuario_id = $2`
	}
	query += ` ORDER BY a.inicio, a.id`

	rows, err := h.Pool.Query(r.Context(), query, empresaID, usuarioID, inicio, fim)
	if err != nil {
		JsonError(w, "Erro ao listar agendamentos", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	itens := make([]agendamentoJSON, 0)
	for rows.Next() {
		var item agendamentoJSON
		if err := rows.Scan(&item.ID, &item.EmpresaID, &item.UsuarioID, &item.UsuarioNome,
			&item.CriadoPorUsuarioID, &item.CriadoPorNome,
			&item.Titulo, &item.Descricao, &item.Local,
			&item.Inicio, &item.Fim, &item.DiaTodo, &item.Situacao,
			&item.ConcluidoEm, &item.CanceladoEm, &item.MotivoCancelamento,
			&item.CreatedAt); err != nil {
			JsonError(w, "Erro ao ler agendamentos", http.StatusInternalServerError)
			return
		}
		itens = append(itens, item)
	}
	if err := rows.Err(); err != nil {
		JsonError(w, "Erro ao ler agendamentos", http.StatusInternalServerError)
		return
	}

	JsonSuccess(w, itens)
}

func (h *AgendamentoHandler) Criar(w http.ResponseWriter, r *http.Request) {
	empresaID, usuarioID, ok := h.contexto(r)
	if !ok {
		JsonError(w, "Sessao invalida", http.StatusUnauthorized)
		return
	}

	var req struct {
		UsuarioID int    `json:"usuario_id"`
		Titulo    string `json:"titulo"`
		Descricao string `json:"descricao"`
		Local     string `json:"local"`
		Inicio    string `json:"inicio"`
		Fim       string `json:"fim"`
		DiaTodo   bool   `json:"dia_todo"`
	}
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		JsonError(w, "Dados invalidos", http.StatusBadRequest)
		return
	}

	titulo := limitarTexto(strings.TrimSpace(req.Titulo), 200)
	if titulo == "" {
		JsonError(w, "Informe o titulo", http.StatusBadRequest)
		return
	}

	inicio, err := parseDataHora(req.Inicio)
	if err != nil {
		JsonError(w, "Informe uma data/hora de inicio valida", http.StatusBadRequest)
		return
	}

	var fimPtr *time.Time
	if strings.TrimSpace(req.Fim) != "" {
		fim, err := parseDataHora(req.Fim)
		if err != nil {
			JsonError(w, "Informe uma data/hora de fim valida", http.StatusBadRequest)
			return
		}
		if fim.Before(inicio) {
			JsonError(w, "O fim nao pode ser anterior ao inicio", http.StatusBadRequest)
			return
		}
		fimPtr = &fim
	}

	destinatario := req.UsuarioID
	if destinatario <= 0 {
		destinatario = usuarioID
	}
	if err := h.usuarioDaEmpresa(r.Context(), empresaID, destinatario); err != nil {
		JsonError(w, "Destinatario invalido para esta empresa", http.StatusBadRequest)
		return
	}

	descricao := limitarTexto(strings.TrimSpace(req.Descricao), 4000)
	local := limitarTexto(strings.TrimSpace(req.Local), 200)

	tx, err := h.Pool.Begin(r.Context())
	if err != nil {
		JsonError(w, "Erro ao salvar agendamento", http.StatusInternalServerError)
		return
	}
	defer tx.Rollback(r.Context())

	id, err := database.GerarID(r.Context(), tx, empresaID, "agendamento")
	if err != nil {
		JsonError(w, err.Error(), http.StatusInternalServerError)
		return
	}

	_, err = tx.Exec(r.Context(), `
		INSERT INTO public.agendamento
			(empresa_id, id, usuario_id, criado_por_usuario_id, titulo, descricao, local, inicio, fim, dia_todo, situacao)
		VALUES ($1, $2, $3, $4, $5, NULLIF($6, ''), NULLIF($7, ''), $8, $9, $10, 0)
	`, empresaID, id, destinatario, usuarioID, titulo, descricao, local, inicio, fimPtr, req.DiaTodo)
	if err != nil {
		JsonError(w, "Erro ao salvar agendamento", http.StatusInternalServerError)
		return
	}

	h.registrarLog(r.Context(), tx, empresaID, id, usuarioID, "CRIAR", "REGISTRO", "", titulo)

	if destinatario != usuarioID {
		corpo := "Voce recebeu um novo agendamento: " + titulo
		_ = h.notificar(r.Context(), tx, empresaID, []int{destinatario}, "solicitacao",
			"Novo agendamento: "+titulo, corpo, fmt.Sprintf("/agenda?id=%d", id), usuarioID,
			fmt.Sprintf("agendamento:%d:criado", id))
	}

	if err := tx.Commit(r.Context()); err != nil {
		JsonError(w, "Erro ao salvar agendamento", http.StatusInternalServerError)
		return
	}

	JsonSuccess(w, map[string]interface{}{"ok": true, "id": id})
}

func (h *AgendamentoHandler) Atualizar(w http.ResponseWriter, r *http.Request) {
	empresaID, usuarioID, ok := h.contexto(r)
	if !ok {
		JsonError(w, "Sessao invalida", http.StatusUnauthorized)
		return
	}

	id := parseInt(chi.URLParam(r, "id"), 0)
	if id <= 0 {
		JsonError(w, "Informe o id do agendamento", http.StatusBadRequest)
		return
	}

	var req struct {
		UsuarioID int    `json:"usuario_id"`
		Titulo    string `json:"titulo"`
		Descricao string `json:"descricao"`
		Local     string `json:"local"`
		Inicio    string `json:"inicio"`
		Fim       string `json:"fim"`
		DiaTodo   bool   `json:"dia_todo"`
	}
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		JsonError(w, "Dados invalidos", http.StatusBadRequest)
		return
	}

	titulo := limitarTexto(strings.TrimSpace(req.Titulo), 200)
	if titulo == "" {
		JsonError(w, "Informe o titulo", http.StatusBadRequest)
		return
	}

	inicio, err := parseDataHora(req.Inicio)
	if err != nil {
		JsonError(w, "Informe uma data/hora de inicio valida", http.StatusBadRequest)
		return
	}

	var fimPtr *time.Time
	if strings.TrimSpace(req.Fim) != "" {
		fim, err := parseDataHora(req.Fim)
		if err != nil {
			JsonError(w, "Informe uma data/hora de fim valida", http.StatusBadRequest)
			return
		}
		if fim.Before(inicio) {
			JsonError(w, "O fim nao pode ser anterior ao inicio", http.StatusBadRequest)
			return
		}
		fimPtr = &fim
	}

	var criador, situacao, destinatarioAtual int
	if err := h.Pool.QueryRow(r.Context(), `
		SELECT criado_por_usuario_id, situacao, usuario_id
		  FROM public.agendamento
		 WHERE empresa_id = $1 AND id = $2 AND status = 1
	`, empresaID, id).Scan(&criador, &situacao, &destinatarioAtual); err != nil {
		if err == pgx.ErrNoRows {
			JsonError(w, "Agendamento nao encontrado", http.StatusNotFound)
		} else {
			JsonError(w, "Erro ao carregar agendamento", http.StatusInternalServerError)
		}
		return
	}

	if criador != usuarioID {
		JsonError(w, "Somente quem criou pode editar", http.StatusForbidden)
		return
	}
	if situacao != 0 {
		JsonError(w, "Somente agendamentos em aberto podem ser editados", http.StatusBadRequest)
		return
	}

	destinatario := req.UsuarioID
	if destinatario <= 0 {
		destinatario = destinatarioAtual
	}
	if err := h.usuarioDaEmpresa(r.Context(), empresaID, destinatario); err != nil {
		JsonError(w, "Destinatario invalido para esta empresa", http.StatusBadRequest)
		return
	}

	descricao := limitarTexto(strings.TrimSpace(req.Descricao), 4000)
	local := limitarTexto(strings.TrimSpace(req.Local), 200)

	tx, err := h.Pool.Begin(r.Context())
	if err != nil {
		JsonError(w, "Erro ao salvar agendamento", http.StatusInternalServerError)
		return
	}
	defer tx.Rollback(r.Context())

	tag, err := tx.Exec(r.Context(), `
		UPDATE public.agendamento
		   SET usuario_id = $3, titulo = $4, descricao = NULLIF($5, ''), local = NULLIF($6, ''),
		       inicio = $7, fim = $8, dia_todo = $9, updated_at = NOW()
		 WHERE empresa_id = $1 AND id = $2 AND criado_por_usuario_id = $10 AND status = 1
	`, empresaID, id, destinatario, titulo, descricao, local, inicio, fimPtr, req.DiaTodo, usuarioID)
	if err != nil {
		JsonError(w, "Erro ao salvar agendamento", http.StatusInternalServerError)
		return
	}
	if tag.RowsAffected() == 0 {
		JsonError(w, "Agendamento nao encontrado", http.StatusNotFound)
		return
	}

	h.registrarLog(r.Context(), tx, empresaID, id, usuarioID, "EDITAR", "REGISTRO", "", titulo)

	if err := tx.Commit(r.Context()); err != nil {
		JsonError(w, "Erro ao salvar agendamento", http.StatusInternalServerError)
		return
	}

	JsonSuccess(w, map[string]interface{}{"ok": true, "id": id})
}

func (h *AgendamentoHandler) Concluir(w http.ResponseWriter, r *http.Request) {
	empresaID, usuarioID, ok := h.contexto(r)
	if !ok {
		JsonError(w, "Sessao invalida", http.StatusUnauthorized)
		return
	}

	id := parseInt(chi.URLParam(r, "id"), 0)
	if id <= 0 {
		JsonError(w, "Informe o id do agendamento", http.StatusBadRequest)
		return
	}

	var destinatario, criador, situacao int
	var titulo string
	if err := h.Pool.QueryRow(r.Context(), `
		SELECT usuario_id, criado_por_usuario_id, situacao, titulo
		  FROM public.agendamento
		 WHERE empresa_id = $1 AND id = $2 AND status = 1
	`, empresaID, id).Scan(&destinatario, &criador, &situacao, &titulo); err != nil {
		if err == pgx.ErrNoRows {
			JsonError(w, "Agendamento nao encontrado", http.StatusNotFound)
		} else {
			JsonError(w, "Erro ao carregar agendamento", http.StatusInternalServerError)
		}
		return
	}

	if destinatario != usuarioID {
		JsonError(w, "Somente o destinatario pode concluir", http.StatusForbidden)
		return
	}
	if situacao != 0 {
		JsonError(w, "Somente agendamentos em aberto podem ser concluidos", http.StatusBadRequest)
		return
	}

	tx, err := h.Pool.Begin(r.Context())
	if err != nil {
		JsonError(w, "Erro ao concluir agendamento", http.StatusInternalServerError)
		return
	}
	defer tx.Rollback(r.Context())

	if _, err := tx.Exec(r.Context(), `
		UPDATE public.agendamento
		   SET situacao = 1, concluido_em = NOW(), concluido_por_usuario_id = $3, updated_at = NOW()
		 WHERE empresa_id = $1 AND id = $2 AND status = 1
	`, empresaID, id, usuarioID); err != nil {
		JsonError(w, "Erro ao concluir agendamento", http.StatusInternalServerError)
		return
	}

	h.registrarLog(r.Context(), tx, empresaID, id, usuarioID, "CONCLUIR", "situacao", "0", "1")

	destinatarios := destinatariosUnicos(destinatario, criador)
	corpo := "O agendamento foi concluido: " + titulo
	_ = h.notificar(r.Context(), tx, empresaID, destinatarios, "sucesso",
		"Agendamento concluido: "+titulo, corpo, fmt.Sprintf("/agenda?id=%d", id), usuarioID,
		fmt.Sprintf("agendamento:%d:concluido", id))

	if err := tx.Commit(r.Context()); err != nil {
		JsonError(w, "Erro ao concluir agendamento", http.StatusInternalServerError)
		return
	}

	JsonSuccess(w, map[string]interface{}{"ok": true, "id": id})
}

func (h *AgendamentoHandler) Cancelar(w http.ResponseWriter, r *http.Request) {
	empresaID, usuarioID, ok := h.contexto(r)
	if !ok {
		JsonError(w, "Sessao invalida", http.StatusUnauthorized)
		return
	}

	id := parseInt(chi.URLParam(r, "id"), 0)
	if id <= 0 {
		JsonError(w, "Informe o id do agendamento", http.StatusBadRequest)
		return
	}

	var req struct {
		Motivo string `json:"motivo"`
	}
	if r.Body != nil {
		_ = json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req)
	}

	var destinatario, criador, situacao int
	var titulo string
	if err := h.Pool.QueryRow(r.Context(), `
		SELECT usuario_id, criado_por_usuario_id, situacao, titulo
		  FROM public.agendamento
		 WHERE empresa_id = $1 AND id = $2 AND status = 1
	`, empresaID, id).Scan(&destinatario, &criador, &situacao, &titulo); err != nil {
		if err == pgx.ErrNoRows {
			JsonError(w, "Agendamento nao encontrado", http.StatusNotFound)
		} else {
			JsonError(w, "Erro ao carregar agendamento", http.StatusInternalServerError)
		}
		return
	}

	if criador != usuarioID {
		JsonError(w, "Somente quem criou pode cancelar", http.StatusForbidden)
		return
	}
	if situacao != 0 {
		JsonError(w, "Somente agendamentos em aberto podem ser cancelados", http.StatusBadRequest)
		return
	}

	motivo := limitarTexto(strings.TrimSpace(req.Motivo), 255)

	tx, err := h.Pool.Begin(r.Context())
	if err != nil {
		JsonError(w, "Erro ao cancelar agendamento", http.StatusInternalServerError)
		return
	}
	defer tx.Rollback(r.Context())

	if _, err := tx.Exec(r.Context(), `
		UPDATE public.agendamento
		   SET situacao = 2, cancelado_em = NOW(), cancelado_por_usuario_id = $3,
		       motivo_cancelamento = NULLIF($4, ''), updated_at = NOW()
		 WHERE empresa_id = $1 AND id = $2 AND status = 1
	`, empresaID, id, usuarioID, motivo); err != nil {
		JsonError(w, "Erro ao cancelar agendamento", http.StatusInternalServerError)
		return
	}

	h.registrarLog(r.Context(), tx, empresaID, id, usuarioID, "CANCELAR", "situacao", "0", "2")

	if destinatario != usuarioID {
		corpo := "O agendamento foi cancelado: " + titulo
		_ = h.notificar(r.Context(), tx, empresaID, []int{destinatario}, "alerta",
			"Agendamento cancelado: "+titulo, corpo, fmt.Sprintf("/agenda?id=%d", id), usuarioID,
			fmt.Sprintf("agendamento:%d:cancelado", id))
	}

	if err := tx.Commit(r.Context()); err != nil {
		JsonError(w, "Erro ao cancelar agendamento", http.StatusInternalServerError)
		return
	}

	JsonSuccess(w, map[string]interface{}{"ok": true, "id": id})
}

func (h *AgendamentoHandler) Buscar(w http.ResponseWriter, r *http.Request) {
	empresaID, usuarioID, ok := h.contexto(r)
	if !ok {
		JsonError(w, "Sessao invalida", http.StatusUnauthorized)
		return
	}

	id := parseInt(chi.URLParam(r, "id"), 0)
	if id <= 0 {
		JsonError(w, "Informe o id do agendamento", http.StatusBadRequest)
		return
	}

	var item agendamentoJSON
	err := h.Pool.QueryRow(r.Context(), `
		SELECT a.id, a.empresa_id, a.usuario_id, COALESCE(u.nome, ''),
		       a.criado_por_usuario_id, COALESCE(c.nome, ''),
		       a.titulo, COALESCE(a.descricao, ''), COALESCE(a.local, ''),
		       a.inicio, a.fim, a.dia_todo, a.situacao,
		       a.concluido_em, a.cancelado_em, COALESCE(a.motivo_cancelamento, ''),
		       a.created_at
		  FROM public.agendamento a
		  JOIN public.usuario u ON u.empresa_id = a.empresa_id AND u.id = a.usuario_id
		  LEFT JOIN public.usuario c ON c.empresa_id = a.empresa_id AND c.id = a.criado_por_usuario_id
		 WHERE a.empresa_id = $1 AND a.id = $2 AND a.status = 1
		   AND (a.usuario_id = $3 OR a.criado_por_usuario_id = $3)
	`, empresaID, id, usuarioID).Scan(&item.ID, &item.EmpresaID, &item.UsuarioID, &item.UsuarioNome,
		&item.CriadoPorUsuarioID, &item.CriadoPorNome,
		&item.Titulo, &item.Descricao, &item.Local,
		&item.Inicio, &item.Fim, &item.DiaTodo, &item.Situacao,
		&item.ConcluidoEm, &item.CanceladoEm, &item.MotivoCancelamento,
		&item.CreatedAt)
	if err != nil {
		if err == pgx.ErrNoRows {
			JsonError(w, "Agendamento nao encontrado", http.StatusNotFound)
		} else {
			JsonError(w, "Erro ao carregar agendamento", http.StatusInternalServerError)
		}
		return
	}

	JsonSuccess(w, item)
}

func (h *AgendamentoHandler) ComentariosListar(w http.ResponseWriter, r *http.Request) {
	empresaID, usuarioID, ok := h.contexto(r)
	if !ok {
		JsonError(w, "Sessao invalida", http.StatusUnauthorized)
		return
	}

	id := parseInt(chi.URLParam(r, "id"), 0)
	if id <= 0 {
		JsonError(w, "Informe o id do agendamento", http.StatusBadRequest)
		return
	}

	var destinatario, criador int
	if err := h.Pool.QueryRow(r.Context(), `
		SELECT usuario_id, criado_por_usuario_id
		  FROM public.agendamento
		 WHERE empresa_id = $1 AND id = $2 AND status = 1
	`, empresaID, id).Scan(&destinatario, &criador); err != nil {
		if err == pgx.ErrNoRows {
			JsonError(w, "Agendamento nao encontrado", http.StatusNotFound)
		} else {
			JsonError(w, "Erro ao carregar agendamento", http.StatusInternalServerError)
		}
		return
	}

	if usuarioID != destinatario && usuarioID != criador {
		JsonError(w, "Sem acesso a este agendamento", http.StatusForbidden)
		return
	}

	rows, err := h.Pool.Query(r.Context(), `
		SELECT c.id, c.usuario_id, COALESCE(u.nome, ''), c.comentario, c.created_at
		  FROM public.agendamento_comentario c
		  JOIN public.usuario u ON u.empresa_id = c.empresa_id AND u.id = c.usuario_id
		 WHERE c.empresa_id = $1 AND c.agendamento_id = $2 AND c.status = 1
		 ORDER BY c.created_at, c.id
	`, empresaID, id)
	if err != nil {
		JsonError(w, "Erro ao listar comentarios", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	itens := make([]agendamentoComentarioJSON, 0)
	for rows.Next() {
		var item agendamentoComentarioJSON
		if err := rows.Scan(&item.ID, &item.UsuarioID, &item.UsuarioNome, &item.Comentario, &item.CreatedAt); err != nil {
			JsonError(w, "Erro ao ler comentarios", http.StatusInternalServerError)
			return
		}
		itens = append(itens, item)
	}
	if err := rows.Err(); err != nil {
		JsonError(w, "Erro ao ler comentarios", http.StatusInternalServerError)
		return
	}

	JsonSuccess(w, itens)
}

func (h *AgendamentoHandler) ComentarioCriar(w http.ResponseWriter, r *http.Request) {
	empresaID, usuarioID, ok := h.contexto(r)
	if !ok {
		JsonError(w, "Sessao invalida", http.StatusUnauthorized)
		return
	}

	id := parseInt(chi.URLParam(r, "id"), 0)
	if id <= 0 {
		JsonError(w, "Informe o id do agendamento", http.StatusBadRequest)
		return
	}

	var req struct {
		Comentario string `json:"comentario"`
	}
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20)).Decode(&req); err != nil {
		JsonError(w, "Dados invalidos", http.StatusBadRequest)
		return
	}

	texto := limitarTexto(strings.TrimSpace(req.Comentario), 4000)
	if texto == "" {
		JsonError(w, "Informe o comentario", http.StatusBadRequest)
		return
	}

	var destinatario, criador, situacao int
	var titulo string
	if err := h.Pool.QueryRow(r.Context(), `
		SELECT usuario_id, criado_por_usuario_id, situacao, titulo
		  FROM public.agendamento
		 WHERE empresa_id = $1 AND id = $2 AND status = 1
	`, empresaID, id).Scan(&destinatario, &criador, &situacao, &titulo); err != nil {
		if err == pgx.ErrNoRows {
			JsonError(w, "Agendamento nao encontrado", http.StatusNotFound)
		} else {
			JsonError(w, "Erro ao carregar agendamento", http.StatusInternalServerError)
		}
		return
	}

	if usuarioID != destinatario && usuarioID != criador {
		JsonError(w, "Sem acesso a este agendamento", http.StatusForbidden)
		return
	}
	if situacao == 2 {
		JsonError(w, "Agendamento cancelado nao aceita comentarios", http.StatusBadRequest)
		return
	}

	tx, err := h.Pool.Begin(r.Context())
	if err != nil {
		JsonError(w, "Erro ao salvar comentario", http.StatusInternalServerError)
		return
	}
	defer tx.Rollback(r.Context())

	comentarioID, err := database.GerarID(r.Context(), tx, empresaID, "agendamento_comentario")
	if err != nil {
		JsonError(w, err.Error(), http.StatusInternalServerError)
		return
	}

	if _, err := tx.Exec(r.Context(), `
		INSERT INTO public.agendamento_comentario
			(empresa_id, id, agendamento_id, usuario_id, comentario)
		VALUES ($1, $2, $3, $4, $5)
	`, empresaID, comentarioID, id, usuarioID, texto); err != nil {
		JsonError(w, "Erro ao salvar comentario", http.StatusInternalServerError)
		return
	}

	h.registrarLog(r.Context(), tx, empresaID, id, usuarioID, "COMENTAR", "comentario", "", texto)

	destinatarios := destinatariosExceto(usuarioID, destinatario, criador)
	_ = h.notificar(r.Context(), tx, empresaID, destinatarios, "info",
		"Novo comentario: "+titulo, texto, fmt.Sprintf("/agenda?id=%d", id), usuarioID,
		fmt.Sprintf("agendamento:%d:comentario:%d", id, comentarioID))

	if err := tx.Commit(r.Context()); err != nil {
		JsonError(w, "Erro ao salvar comentario", http.StatusInternalServerError)
		return
	}

	JsonSuccess(w, map[string]interface{}{"ok": true, "id": comentarioID})
}

func (h *AgendamentoHandler) usuarioDaEmpresa(ctx context.Context, empresaID, usuarioID int) error {
	var existe bool
	if err := h.Pool.QueryRow(ctx, `
		SELECT EXISTS (SELECT 1 FROM public.usuario WHERE empresa_id = $1 AND id = $2)
	`, empresaID, usuarioID).Scan(&existe); err != nil {
		return err
	}
	if !existe {
		return fmt.Errorf("usuario invalido")
	}
	return nil
}

func (h *AgendamentoHandler) registrarLog(ctx context.Context, tx pgx.Tx, empresaID, agendamentoID, usuarioID int, operacao, campo, anterior, novo string) {
	_, _ = tx.Exec(ctx, `
		INSERT INTO public.agendamento_log
			(empresa_id, agendamento_id, usuario_id, operacao, campo_alterado, valor_anterior, valor_novo)
		VALUES ($1, $2, $3, $4, $5, NULLIF($6, ''), NULLIF($7, ''))
	`, empresaID, agendamentoID, usuarioID, operacao, campo, anterior, novo)
}

func (h *AgendamentoHandler) notificar(ctx context.Context, tx pgx.Tx, empresaID int, destinatarios []int, tipo, titulo, corpo, rota string, remetenteID int, chave string) error {
	destinatarios = destinatariosUnicos(destinatarios...)
	if len(destinatarios) == 0 {
		return nil
	}

	var mensagemID int64
	err := tx.QueryRow(ctx, `
		INSERT INTO public.mensagem
			(empresa_id, modulo, tipo, titulo, corpo, acao_rota, prioridade, remetente_id, chave_evento)
		VALUES ($1, 'gestor', $2, $3, NULLIF($4, ''), NULLIF($5, ''), 0, $6, NULLIF($7, ''))
		ON CONFLICT (chave_evento) DO NOTHING
		RETURNING id
	`, empresaID, tipo, titulo, corpo, rota, remetenteID, chave).Scan(&mensagemID)
	if err == pgx.ErrNoRows {
		return nil
	}
	if err != nil {
		return err
	}

	for _, usuarioID := range destinatarios {
		if _, err := tx.Exec(ctx, `
			INSERT INTO public.mensagem_destinatario (mensagem_id, empresa_id, usuario_id)
			SELECT $1, $2, $3
			 WHERE EXISTS (SELECT 1 FROM public.usuario WHERE empresa_id = $2 AND id = $3)
			ON CONFLICT DO NOTHING
		`, mensagemID, empresaID, usuarioID); err != nil {
			return err
		}
	}
	return nil
}

func intervaloMes(inicioStr, fimStr string) (time.Time, time.Time) {
	agora := time.Now()
	inicio := time.Date(agora.Year(), agora.Month(), 1, 0, 0, 0, 0, time.Local)
	fim := inicio.AddDate(0, 1, 0)

	if t, err := parseDataDia(inicioStr); err == nil {
		inicio = t
	}
	if t, err := parseDataDia(fimStr); err == nil {
		fim = t
	}
	if !fim.After(inicio) {
		fim = inicio.AddDate(0, 1, 0)
	}
	return inicio, fim
}

func parseDataDia(s string) (time.Time, error) {
	s = strings.TrimSpace(s)
	if s == "" {
		return time.Time{}, fmt.Errorf("vazio")
	}
	if len(s) > 10 {
		s = s[:10]
	}
	return time.ParseInLocation("2006-01-02", s, time.Local)
}

func parseDataHora(s string) (time.Time, error) {
	s = strings.TrimSpace(s)
	if s == "" {
		return time.Time{}, fmt.Errorf("data obrigatoria")
	}
	layouts := []string{
		time.RFC3339Nano,
		time.RFC3339,
		"2006-01-02T15:04:05",
		"2006-01-02T15:04",
		"2006-01-02 15:04:05",
		"2006-01-02 15:04",
		"2006-01-02",
	}
	for _, layout := range layouts {
		if t, err := time.ParseInLocation(layout, s, time.Local); err == nil {
			return t, nil
		}
	}
	return time.Time{}, fmt.Errorf("data invalida")
}

func destinatariosUnicos(ids ...int) []int {
	vistos := make(map[int]bool, len(ids))
	resultado := make([]int, 0, len(ids))
	for _, id := range ids {
		if id <= 0 || vistos[id] {
			continue
		}
		vistos[id] = true
		resultado = append(resultado, id)
	}
	return resultado
}

func destinatariosExceto(ator int, ids ...int) []int {
	unicos := destinatariosUnicos(ids...)
	resultado := make([]int, 0, len(unicos))
	for _, id := range unicos {
		if id != ator {
			resultado = append(resultado, id)
		}
	}
	return resultado
}
