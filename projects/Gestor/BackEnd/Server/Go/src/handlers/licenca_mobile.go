package handlers

import (
	"context"
	"net/http"

	"github.com/jackc/pgx/v5/pgxpool"

	"gestor-server/middleware"
)

type LicencaMobileHandler struct {
	Pool *pgxpool.Pool
}

func NewLicencaMobileHandler(pool *pgxpool.Pool) *LicencaMobileHandler {
	return &LicencaMobileHandler{Pool: pool}
}

type TokenLiberadoMobile struct {
	App               string `json:"app"`
	Documento         string `json:"documento"`
	Data              string `json:"data"`
	Hora              string `json:"hora"`
	Token             string `json:"token"`
	Cidade            string `json:"cidade"`
	UF                string `json:"uf"`
	ValorPagoCentavos int64  `json:"valor_pago_centavos"`
	ValorCentavos     int64  `json:"valor_centavos"`
	HasComprovante    bool   `json:"has_comprovante"`
}

func (h *LicencaMobileHandler) ListarTokensLiberados(w http.ResponseWriter, r *http.Request) {
	if !middleware.GetIsSuperadmin(r) || middleware.GetEmpresaLogada(r) != 1 {
		JsonError(w, "Acesso restrito ao superadmin da empresa principal", http.StatusForbidden)
		return
	}

	rows, err := h.Pool.Query(context.Background(), `
		SELECT app, documento, data, hora, token, cidade, uf,
		       valor_pago_centavos, valor_centavos, has_comprovante
		  FROM (
			SELECT
				'titulos'::text AS app,
				COALESCE(NULLIF(s.cnpj, ''), NULLIF(l.cnpj, ''), '') AS documento,
				to_char(COALESCE(s.liberado_em, l.emitido_em) AT TIME ZONE 'America/Sao_Paulo', 'YYYY-MM-DD') AS data,
				to_char(COALESCE(s.liberado_em, l.emitido_em) AT TIME ZONE 'America/Sao_Paulo', 'HH24:MI') AS hora,
				l.token AS token,
				COALESCE(s.cidade, '') AS cidade,
				COALESCE(s.uf, '') AS uf,
				COALESCE(s.valor_pago_centavos, 0) AS valor_pago_centavos,
				COALESCE(s.valor_centavos, 0) AS valor_centavos,
				(s.comprovante_base64 IS NOT NULL AND s.comprovante_base64 <> '') AS has_comprovante,
				COALESCE(s.liberado_em, l.emitido_em) AS ordenacao
			  FROM public.licenca_titulos_pagar l
			  LEFT JOIN public.licenca_titulos_pagar_solicitacao s
				ON s.licenca_id = l.id
			UNION ALL
			SELECT
				'receitas'::text AS app,
				COALESCE(NULLIF(s.cnpj, ''), NULLIF(l.cnpj, ''), '') AS documento,
				to_char(COALESCE(s.liberado_em, l.emitido_em) AT TIME ZONE 'America/Sao_Paulo', 'YYYY-MM-DD') AS data,
				to_char(COALESCE(s.liberado_em, l.emitido_em) AT TIME ZONE 'America/Sao_Paulo', 'HH24:MI') AS hora,
				l.token AS token,
				COALESCE(s.cidade, '') AS cidade,
				COALESCE(s.uf, '') AS uf,
				COALESCE(s.valor_pago_centavos, 0) AS valor_pago_centavos,
				COALESCE(s.valor_centavos, 0) AS valor_centavos,
				(s.comprovante_base64 IS NOT NULL AND s.comprovante_base64 <> '') AS has_comprovante,
				COALESCE(s.liberado_em, l.emitido_em) AS ordenacao
			  FROM public.licenca_receitas l
			  LEFT JOIN public.licenca_receitas_solicitacao s
				ON s.licenca_id = l.id
		  ) t
		 ORDER BY ordenacao DESC, token
	`)
	if err != nil {
		JsonError(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	lista := make([]TokenLiberadoMobile, 0)
	for rows.Next() {
		var item TokenLiberadoMobile
		if err := rows.Scan(
			&item.App,
			&item.Documento,
			&item.Data,
			&item.Hora,
			&item.Token,
			&item.Cidade,
			&item.UF,
			&item.ValorPagoCentavos,
			&item.ValorCentavos,
			&item.HasComprovante,
		); err != nil {
			JsonError(w, err.Error(), http.StatusInternalServerError)
			return
		}
		lista = append(lista, item)
	}
	if err := rows.Err(); err != nil {
		JsonError(w, err.Error(), http.StatusInternalServerError)
		return
	}

	JsonSuccess(w, lista)
}
