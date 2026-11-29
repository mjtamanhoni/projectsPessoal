package handlers

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"strings"

	"github.com/jackc/pgx/v5/pgxpool"
)

const (
	appSourceTitulosOnline = "titulos_online"
	moduloTitulosOnline    = "titulos_online"
	rotaTitulosPagar       = "/titulos-pagar"
)

func requisicaoDoApp(r *http.Request, app string) bool {
	return strings.EqualFold(strings.TrimSpace(r.Header.Get("X-App-Source")), app)
}

func notificarTitulosApp(ctx context.Context, pool *pgxpool.Pool, empresaID int, tipo, titulo, corpo string) {
	if empresaID <= 0 || pool == nil {
		return
	}
	tipo = limitarTexto(tipo, 20)
	if !tipoMensagemValido(tipo) {
		tipo = "info"
	}
	titulo = limitarTexto(titulo, 200)
	if titulo == "" {
		return
	}
	corpo = limitarTexto(corpo, 4000)
	if _, err := pool.Exec(ctx, `
		INSERT INTO public.mensagem
			(empresa_id, modulo, tipo, titulo, corpo, acao_rota, prioridade)
		VALUES ($1, $2, $3, $4, NULLIF($5, ''), $6, 0)
	`, empresaID, moduloTitulosOnline, tipo, titulo, corpo, rotaTitulosPagar); err != nil {
		log.Printf("[notificacao-app] Erro ao criar mensagem (empresa=%d): %v", empresaID, err)
	}
}

func notificarNovosTitulosApp(ctx context.Context, pool *pgxpool.Pool, empresaID int, itens []map[string]interface{}) {
	if len(itens) == 0 {
		return
	}

	if len(itens) == 1 {
		item := itens[0]
		partes := make([]string, 0, 4)
		if credor := strings.TrimSpace(getStr(item, "credor")); credor != "" {
			partes = append(partes, "Credor: "+credor)
		}
		if valor := getFloat(item, "valor_total"); valor > 0 {
			partes = append(partes, "Valor: "+formatarMoedaBR(valor))
		}
		if venc := strings.TrimSpace(getStr(item, "data_vencimento")); venc != "" {
			partes = append(partes, "Vencimento: "+formatarDataBR(venc))
		}
		if parcela := getInt(item, "parcela"); parcela > 1 {
			partes = append(partes, fmt.Sprintf("Parcela: %d", parcela))
		}
		notificarTitulosApp(ctx, pool, empresaID, "info",
			"Novo título a pagar cadastrado pelo APP", strings.Join(partes, " | "))
		return
	}

	total := 0.0
	credores := make(map[string]bool)
	primeiroVenc := ""
	for _, item := range itens {
		total += getFloat(item, "valor_total")
		if credor := strings.TrimSpace(getStr(item, "credor")); credor != "" {
			credores[credor] = true
		}
		if venc := strings.TrimSpace(getStr(item, "data_vencimento")); venc != "" {
			if primeiroVenc == "" || venc < primeiroVenc {
				primeiroVenc = venc
			}
		}
	}

	partes := []string{fmt.Sprintf("%d títulos cadastrados pelo APP", len(itens))}
	switch len(credores) {
	case 0:
	case 1:
		for credor := range credores {
			partes = append(partes, "Credor: "+credor)
		}
	default:
		partes = append(partes, "Vários credores")
	}
	if total > 0 {
		partes = append(partes, "Total: "+formatarMoedaBR(total))
	}
	if primeiroVenc != "" {
		partes = append(partes, "1º vencimento: "+formatarDataBR(primeiroVenc))
	}

	notificarTitulosApp(ctx, pool, empresaID, "info",
		fmt.Sprintf("%d novos títulos a pagar pelo APP", len(itens)), strings.Join(partes, " | "))
}

func formatarMoedaBR(valor float64) string {
	negativo := valor < 0
	if negativo {
		valor = -valor
	}
	s := fmt.Sprintf("%.2f", valor)
	partes := strings.SplitN(s, ".", 2)
	inteiro := partes[0]

	var b strings.Builder
	for i, c := range inteiro {
		if i > 0 && (len(inteiro)-i)%3 == 0 {
			b.WriteByte('.')
		}
		b.WriteRune(c)
	}

	res := "R$ " + b.String()
	if len(partes) == 2 {
		res += "," + partes[1]
	}
	if negativo {
		res = "-" + res
	}
	return res
}

func formatarDataBR(data string) string {
	data = strings.TrimSpace(data)
	if len(data) > 10 {
		data = data[:10]
	}
	if len(data) == 10 && data[4] == '-' && data[7] == '-' {
		return data[8:10] + "/" + data[5:7] + "/" + data[0:4]
	}
	return data
}

func statusTituloBaixado(status string) bool {
	switch strings.ToUpper(strings.TrimSpace(status)) {
	case "QUITADO", "PAGO", "BAIXADO":
		return true
	}
	return false
}

type capturaStatus struct {
	http.ResponseWriter
	status int
}

func (c *capturaStatus) WriteHeader(code int) {
	c.status = code
	c.ResponseWriter.WriteHeader(code)
}

func (c *capturaStatus) Write(b []byte) (int, error) {
	if c.status == 0 {
		c.status = http.StatusOK
	}
	return c.ResponseWriter.Write(b)
}

func (c *capturaStatus) statusSucesso() bool {
	return c.status == 0 || (c.status >= 200 && c.status < 300)
}
