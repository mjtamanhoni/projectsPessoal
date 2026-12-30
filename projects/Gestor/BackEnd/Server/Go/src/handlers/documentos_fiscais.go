package handlers

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"io"
	"mime"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"gestor-server/config"
	"gestor-server/middleware"
)

const (
	maxDocumentoFiscalBytes    = 32 << 20
	nomePastaDocumentosFiscais = "Documentos"
)

type DocumentosFiscaisHandler struct {
	Pool *pgxpool.Pool
}

func NewDocumentosFiscaisHandler(pool *pgxpool.Pool) *DocumentosFiscaisHandler {
	return &DocumentosFiscaisHandler{Pool: pool}
}

type documentoFiscalInfo struct {
	Nome        string `json:"nome"`
	Tamanho     int64  `json:"tamanho"`
	Modificado  string `json:"modificado"`
	Competencia string `json:"competencia"`
	Tipo        string `json:"tipo"`
	Caminho     string `json:"caminho"`
}

func normalizarCompetenciaFiscal(valor string) (string, error) {
	v := strings.TrimSpace(valor)
	if v == "" {
		return "", errors.New("informe a data de competência")
	}
	v = strings.ReplaceAll(v, "/", "-")

	var ano, mes string
	switch len(v) {
	case 6:
		ano, mes = v[:4], v[4:6]
	case 7:
		if v[4] != '-' {
			return "", errors.New("data de competência inválida")
		}
		ano, mes = v[:4], v[5:7]
	case 10:
		if v[4] != '-' || v[7] != '-' {
			return "", errors.New("data de competência inválida")
		}
		if _, err := time.Parse("2006-01-02", v); err != nil {
			return "", errors.New("data de competência inválida")
		}
		ano, mes = v[:4], v[5:7]
	default:
		return "", errors.New("data de competência inválida")
	}

	anoNum, err := strconv.Atoi(ano)
	if err != nil || anoNum < 1900 || anoNum > 2100 {
		return "", errors.New("data de competência inválida")
	}
	mesNum, err := strconv.Atoi(mes)
	if err != nil || mesNum < 1 || mesNum > 12 {
		return "", errors.New("data de competência inválida")
	}
	return fmt.Sprintf("%04d%02d", anoNum, mesNum), nil
}

func normalizarTipoDocumentoFiscal(valor string) (string, error) {
	switch strings.ToLower(strings.TrimSpace(valor)) {
	case "danfe":
		return "Danfe", nil
	case "xml":
		return "XML", nil
	default:
		return "", errors.New("tipo de documento inválido (use Danfe ou XML)")
	}
}

func sanitizarNomeArquivoFiscal(nome string) string {
	nome = filepath.Base(strings.ReplaceAll(strings.TrimSpace(nome), "\\", "/"))
	replacer := strings.NewReplacer(
		"\\", "-",
		"/", "-",
		":", "-",
		"*", "-",
		"?", "-",
		"\"", "",
		"<", "",
		">", "",
		"|", "-",
		"\x00", "",
	)
	nome = strings.Trim(replacer.Replace(nome), " .")
	return nome
}

func validarArquivoDocumentoFiscal(nome, tipo string, data []byte) error {
	if len(data) == 0 {
		return errors.New("arquivo vazio")
	}
	ext := strings.ToLower(filepath.Ext(nome))
	if tipo == "XML" {
		if ext != ".xml" {
			return errors.New("para XML, selecione um arquivo .xml")
		}
		conteudo := bytes.TrimPrefix(data, []byte{0xEF, 0xBB, 0xBF})
		conteudo = bytes.TrimSpace(conteudo)
		if len(conteudo) == 0 || conteudo[0] != '<' {
			return errors.New("arquivo XML inválido")
		}
		return nil
	}
	switch ext {
	case ".pdf":
		limite := len(data)
		if limite > 1024 {
			limite = 1024
		}
		if !bytes.Contains(data[:limite], []byte("%PDF")) {
			return errors.New("arquivo PDF inválido")
		}
	case ".jpg", ".jpeg":
		if !bytes.HasPrefix(data, []byte{0xFF, 0xD8, 0xFF}) {
			return errors.New("imagem JPG inválida")
		}
	case ".png":
		if !bytes.HasPrefix(data, []byte{0x89, 0x50, 0x4E, 0x47}) {
			return errors.New("imagem PNG inválida")
		}
	default:
		return errors.New("para DANFE, selecione um arquivo PDF, PNG ou JPG")
	}
	return nil
}

func caminhoArquivoUnico(dir, nome string) string {
	caminho := filepath.Join(dir, nome)
	if _, err := os.Stat(caminho); errors.Is(err, os.ErrNotExist) {
		return caminho
	}
	ext := filepath.Ext(nome)
	base := strings.TrimSuffix(nome, ext)
	for i := 1; i < 10000; i++ {
		alternativo := filepath.Join(dir, fmt.Sprintf("%s (%d)%s", base, i, ext))
		if _, err := os.Stat(alternativo); errors.Is(err, os.ErrNotExist) {
			return alternativo
		}
	}
	return filepath.Join(dir, fmt.Sprintf("%s-%d%s", base, time.Now().UnixNano(), ext))
}

func (h *DocumentosFiscaisHandler) cnpjEmpresa(ctx context.Context, empresaID int) (string, error) {
	var bruto string
	err := h.Pool.QueryRow(ctx,
		`SELECT COALESCE(cnpj_cpf, '') FROM public.empresa WHERE id = $1`,
		empresaID).Scan(&bruto)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return "", errors.New("empresa não encontrada")
		}
		return "", errors.New("erro ao consultar empresa")
	}
	cnpj := normalizarDocumento(bruto)
	if cnpj == "" {
		return "", errors.New("empresa sem CNPJ cadastrado")
	}
	return cnpj, nil
}

func diretorioDocumentosFiscais(cnpj, competencia, tipo string) string {
	partes := []string{config.Load().DocumentosFiscaisDir, cnpj, nomePastaDocumentosFiscais, competencia}
	if tipo != "" {
		partes = append(partes, tipo)
	}
	return filepath.Join(partes...)
}

func (h *DocumentosFiscaisHandler) Upload(w http.ResponseWriter, r *http.Request) {
	empresaID := middleware.GetEmpresaLogada(r)

	r.Body = http.MaxBytesReader(w, r.Body, maxDocumentoFiscalBytes+(1<<20))
	if err := r.ParseMultipartForm(8 << 20); err != nil {
		var maxErr *http.MaxBytesError
		if errors.As(err, &maxErr) {
			jsonError(w, "Arquivo muito grande (máx. 32MB)", http.StatusRequestEntityTooLarge)
			return
		}
		jsonError(w, "Formulário de upload inválido", http.StatusBadRequest)
		return
	}
	if r.MultipartForm != nil {
		defer r.MultipartForm.RemoveAll()
	}

	competencia, err := normalizarCompetenciaFiscal(r.FormValue("data_competencia"))
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}
	tipo, err := normalizarTipoDocumentoFiscal(r.FormValue("tipo"))
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}

	arquivo, cabecalho, err := r.FormFile("arquivo")
	if err != nil {
		jsonError(w, "Selecione um arquivo para enviar", http.StatusBadRequest)
		return
	}
	defer arquivo.Close()

	if cabecalho.Size > maxDocumentoFiscalBytes {
		jsonError(w, "Arquivo muito grande (máx. 32MB)", http.StatusRequestEntityTooLarge)
		return
	}
	data, err := io.ReadAll(io.LimitReader(arquivo, maxDocumentoFiscalBytes+1))
	if err != nil {
		jsonError(w, "Erro ao ler o arquivo enviado", http.StatusBadRequest)
		return
	}
	if len(data) > maxDocumentoFiscalBytes {
		jsonError(w, "Arquivo muito grande (máx. 32MB)", http.StatusRequestEntityTooLarge)
		return
	}

	nome := sanitizarNomeArquivoFiscal(cabecalho.Filename)
	if nome == "" {
		jsonError(w, "Nome do arquivo inválido", http.StatusBadRequest)
		return
	}
	if err := validarArquivoDocumentoFiscal(nome, tipo, data); err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}

	cnpj, err := h.cnpjEmpresa(r.Context(), empresaID)
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}

	dir := diretorioDocumentosFiscais(cnpj, competencia, tipo)
	if err := os.MkdirAll(dir, 0755); err != nil {
		jsonError(w, "Erro ao criar diretório de documentos fiscais", http.StatusInternalServerError)
		return
	}

	caminhoFinal := caminhoArquivoUnico(dir, nome)
	if err := os.WriteFile(caminhoFinal, data, 0644); err != nil {
		jsonError(w, "Erro ao gravar o arquivo", http.StatusInternalServerError)
		return
	}

	nomeFinal := filepath.Base(caminhoFinal)
	caminhoRelativo := filepath.ToSlash(filepath.Join(cnpj, nomePastaDocumentosFiscais, competencia, tipo, nomeFinal))
	jsonSuccess(w, map[string]interface{}{
		"mensagem":    "Documento enviado com sucesso",
		"arquivo":     nomeFinal,
		"competencia": competencia,
		"tipo":        tipo,
		"caminho":     caminhoRelativo,
		"tamanho":     len(data),
	})
}

func (h *DocumentosFiscaisHandler) Listar(w http.ResponseWriter, r *http.Request) {
	empresaID := middleware.GetEmpresaLogada(r)

	competenciaParam := r.URL.Query().Get("data_competencia")
	if strings.TrimSpace(competenciaParam) == "" {
		competenciaParam = r.URL.Query().Get("competencia")
	}
	if strings.TrimSpace(competenciaParam) == "" {
		competenciaParam = time.Now().Format("2006-01")
	}
	competencia, err := normalizarCompetenciaFiscal(competenciaParam)
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}

	tipos := []string{"Danfe", "XML"}
	tipoParam := strings.TrimSpace(r.URL.Query().Get("tipo"))
	if tipoParam != "" && !strings.EqualFold(tipoParam, "todos") {
		tipo, err := normalizarTipoDocumentoFiscal(tipoParam)
		if err != nil {
			jsonError(w, err.Error(), http.StatusBadRequest)
			return
		}
		tipos = []string{tipo}
	}

	cnpj, err := h.cnpjEmpresa(r.Context(), empresaID)
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}

	lista := make([]documentoFiscalInfo, 0)
	for _, tipo := range tipos {
		dir := diretorioDocumentosFiscais(cnpj, competencia, tipo)
		entries, err := os.ReadDir(dir)
		if err != nil {
			if errors.Is(err, os.ErrNotExist) {
				continue
			}
			jsonError(w, "Erro ao listar documentos fiscais", http.StatusInternalServerError)
			return
		}
		for _, entry := range entries {
			if entry.IsDir() {
				continue
			}
			info, err := entry.Info()
			if err != nil {
				continue
			}
			lista = append(lista, documentoFiscalInfo{
				Nome:        entry.Name(),
				Tamanho:     info.Size(),
				Modificado:  info.ModTime().UTC().Format(time.RFC3339),
				Competencia: competencia,
				Tipo:        tipo,
				Caminho:     filepath.ToSlash(filepath.Join(cnpj, nomePastaDocumentosFiscais, competencia, tipo, entry.Name())),
			})
		}
	}

	sort.Slice(lista, func(i, j int) bool {
		if lista[i].Modificado == lista[j].Modificado {
			return lista[i].Nome < lista[j].Nome
		}
		return lista[i].Modificado > lista[j].Modificado
	})
	jsonSuccess(w, lista)
}

func parametrosArquivoFiscal(r *http.Request) (competencia, tipo, nome string, err error) {
	competencia, err = normalizarCompetenciaFiscal(r.URL.Query().Get("data_competencia"))
	if err != nil {
		return "", "", "", err
	}
	tipo, err = normalizarTipoDocumentoFiscal(r.URL.Query().Get("tipo"))
	if err != nil {
		return "", "", "", err
	}
	nome = strings.TrimSpace(r.URL.Query().Get("nome"))
	if nome == "" || nome == "." || nome == ".." || strings.ContainsAny(nome, `/\:`) || filepath.Base(nome) != nome {
		return "", "", "", errors.New("nome de arquivo inválido")
	}
	return competencia, tipo, nome, nil
}

func (h *DocumentosFiscaisHandler) Download(w http.ResponseWriter, r *http.Request) {
	empresaID := middleware.GetEmpresaLogada(r)

	competencia, tipo, nome, err := parametrosArquivoFiscal(r)
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}

	cnpj, err := h.cnpjEmpresa(r.Context(), empresaID)
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}

	caminho := filepath.Join(diretorioDocumentosFiscais(cnpj, competencia, tipo), nome)
	arquivo, err := os.Open(caminho)
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			jsonError(w, "Arquivo não encontrado", http.StatusNotFound)
			return
		}
		jsonError(w, "Erro ao abrir o arquivo", http.StatusInternalServerError)
		return
	}
	defer arquivo.Close()

	info, err := arquivo.Stat()
	if err != nil || info.IsDir() {
		jsonError(w, "Arquivo não encontrado", http.StatusNotFound)
		return
	}

	if cd := mime.FormatMediaType("attachment", map[string]string{"filename": nome}); cd != "" {
		w.Header().Set("Content-Disposition", cd)
	}
	http.ServeContent(w, r, nome, info.ModTime(), arquivo)
}

func (h *DocumentosFiscaisHandler) Excluir(w http.ResponseWriter, r *http.Request) {
	empresaID := middleware.GetEmpresaLogada(r)

	competencia, tipo, nome, err := parametrosArquivoFiscal(r)
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}

	cnpj, err := h.cnpjEmpresa(r.Context(), empresaID)
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}

	caminho := filepath.Join(diretorioDocumentosFiscais(cnpj, competencia, tipo), nome)
	info, err := os.Lstat(caminho)
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			jsonError(w, "Arquivo não encontrado", http.StatusNotFound)
			return
		}
		jsonError(w, "Erro ao acessar o arquivo", http.StatusInternalServerError)
		return
	}
	if info.IsDir() {
		jsonError(w, "Arquivo não encontrado", http.StatusNotFound)
		return
	}
	if err := os.Remove(caminho); err != nil {
		if errors.Is(err, os.ErrNotExist) {
			jsonError(w, "Arquivo não encontrado", http.StatusNotFound)
			return
		}
		jsonError(w, "Erro ao excluir o arquivo", http.StatusInternalServerError)
		return
	}

	jsonSuccess(w, map[string]interface{}{"mensagem": "Documento excluído com sucesso"})
}
