package handlers

import (
	"bytes"
	"context"
	"crypto/tls"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"mime"
	"mime/multipart"
	"net"
	"net/http"
	"net/mail"
	"net/smtp"
	"net/textproto"
	"os"
	"path/filepath"
	"strings"
	"time"

	"gestor-server/config"
	"gestor-server/middleware"
)

const (
	maxMensagemEmailFiscal   = 1000
	codigoSMTPNaoConfigurado = "smtp_nao_configurado"
)

type enviarDocumentoFiscalEmailRequest struct {
	Competencia string `json:"data_competencia"`
	Tipo        string `json:"tipo"`
	Nome        string `json:"nome"`
	Email       string `json:"email"`
	Mensagem    string `json:"mensagem"`
}

func emailDestinoValido(valor string) (string, error) {
	destino := strings.TrimSpace(valor)
	if destino == "" {
		return "", errors.New("informe o e-mail de destino")
	}
	if len(destino) > 200 {
		return "", errors.New("e-mail de destino muito longo")
	}
	endereco, err := mail.ParseAddress(destino)
	if err != nil || endereco.Address != destino || !strings.Contains(destino, "@") {
		return "", errors.New("e-mail de destino inválido")
	}
	return endereco.Address, nil
}

func tipoMimeArquivoFiscal(nome string) string {
	switch strings.ToLower(filepath.Ext(nome)) {
	case ".pdf":
		return "application/pdf"
	case ".png":
		return "image/png"
	case ".jpg", ".jpeg":
		return "image/jpeg"
	case ".xml":
		return "application/xml"
	default:
		return "application/octet-stream"
	}
}

func montarCorpoEmailFiscal(nomeEmpresa, tipo, competencia, nomeArquivo, mensagem string) string {
	linhas := []string{
		"Olá,",
		"",
		fmt.Sprintf("Segue em anexo o documento fiscal %s (%s) referente à competência %s.", nomeArquivo, tipo, competencia),
	}
	if mensagem != "" {
		linhas = append(linhas, "", mensagem)
	}
	if nomeEmpresa != "" {
		linhas = append(linhas, "", nomeEmpresa)
	}
	linhas = append(linhas, "", "Enviado pelo Gestor.")
	return strings.Join(linhas, "\r\n")
}

func escreverBase64EmLinhas(w io.Writer, data []byte) error {
	const bloco = 57
	for inicio := 0; inicio < len(data); inicio += bloco {
		fim := inicio + bloco
		if fim > len(data) {
			fim = len(data)
		}
		linha := base64.StdEncoding.EncodeToString(data[inicio:fim]) + "\r\n"
		if _, err := io.WriteString(w, linha); err != nil {
			return err
		}
	}
	if len(data) == 0 {
		_, err := io.WriteString(w, "\r\n")
		return err
	}
	return nil
}

func montarEmailComAnexo(de, para, assunto, corpo, nomeAnexo, tipoMime string, conteudo []byte) ([]byte, error) {
	var buf bytes.Buffer
	multipartWriter := multipart.NewWriter(&buf)

	fmt.Fprintf(&buf, "From: %s\r\n", de)
	fmt.Fprintf(&buf, "To: %s\r\n", para)
	fmt.Fprintf(&buf, "Subject: %s\r\n", mime.BEncoding.Encode("utf-8", assunto))
	fmt.Fprintf(&buf, "Date: %s\r\n", time.Now().Format(time.RFC1123Z))
	fmt.Fprintf(&buf, "MIME-Version: 1.0\r\n")
	fmt.Fprintf(&buf, "Content-Type: multipart/mixed; boundary=%q\r\n\r\n", multipartWriter.Boundary())

	textoHeader := make(textproto.MIMEHeader)
	textoHeader.Set("Content-Type", "text/plain; charset=utf-8")
	textoHeader.Set("Content-Transfer-Encoding", "base64")
	parteTexto, err := multipartWriter.CreatePart(textoHeader)
	if err != nil {
		return nil, err
	}
	if err := escreverBase64EmLinhas(parteTexto, []byte(corpo)); err != nil {
		return nil, err
	}

	tipo := tipoMime
	if tipo == "" {
		tipo = "application/octet-stream"
	}
	anexoHeader := make(textproto.MIMEHeader)
	anexoHeader.Set("Content-Type", mime.FormatMediaType(tipo, map[string]string{"name": nomeAnexo}))
	anexoHeader.Set("Content-Disposition", mime.FormatMediaType("attachment", map[string]string{"filename": nomeAnexo}))
	anexoHeader.Set("Content-Transfer-Encoding", "base64")
	parteAnexo, err := multipartWriter.CreatePart(anexoHeader)
	if err != nil {
		return nil, err
	}
	if err := escreverBase64EmLinhas(parteAnexo, conteudo); err != nil {
		return nil, err
	}

	if err := multipartWriter.Close(); err != nil {
		return nil, err
	}
	return buf.Bytes(), nil
}

func enviarEmailSMTP(cfg *config.Config, remetente, destinatario string, mensagem []byte) error {
	host := strings.TrimSpace(cfg.SMTPHost)
	porta := strings.TrimSpace(cfg.SMTPPort)
	if porta == "" {
		porta = "587"
	}
	endereco := net.JoinHostPort(host, porta)
	dialer := &net.Dialer{Timeout: 15 * time.Second}
	tlsConfig := &tls.Config{ServerName: host, MinVersion: tls.VersionTLS12}

	var (
		conn net.Conn
		err  error
	)
	if porta == "465" {
		conn, err = tls.DialWithDialer(dialer, "tcp", endereco, tlsConfig)
	} else {
		conn, err = dialer.Dial("tcp", endereco)
	}
	if err != nil {
		return fmt.Errorf("conectar ao SMTP: %w", err)
	}

	cliente, err := smtp.NewClient(conn, host)
	if err != nil {
		_ = conn.Close()
		return fmt.Errorf("iniciar SMTP: %w", err)
	}
	defer cliente.Close()

	if porta != "465" {
		if suporta, _ := cliente.Extension("STARTTLS"); suporta {
			if err := cliente.StartTLS(tlsConfig); err != nil {
				return fmt.Errorf("STARTTLS: %w", err)
			}
		}
	}

	if usuario := strings.TrimSpace(cfg.SMTPUser); usuario != "" {
		auth := smtp.PlainAuth("", usuario, cfg.SMTPPassword, host)
		if err := cliente.Auth(auth); err != nil {
			return fmt.Errorf("autenticar SMTP: %w", err)
		}
	}

	if err := cliente.Mail(remetente); err != nil {
		return fmt.Errorf("MAIL FROM: %w", err)
	}
	if err := cliente.Rcpt(destinatario); err != nil {
		return fmt.Errorf("RCPT TO: %w", err)
	}
	escritor, err := cliente.Data()
	if err != nil {
		return fmt.Errorf("DATA: %w", err)
	}
	if _, err := escritor.Write(mensagem); err != nil {
		_ = escritor.Close()
		return fmt.Errorf("enviar mensagem: %w", err)
	}
	if err := escritor.Close(); err != nil {
		return fmt.Errorf("finalizar mensagem: %w", err)
	}
	if err := cliente.Quit(); err != nil {
		return fmt.Errorf("encerrar SMTP: %w", err)
	}
	return nil
}

func (h *DocumentosFiscaisHandler) dadosEmpresaEmail(ctx context.Context, empresaID int) (cnpj, nome string, err error) {
	var brutoCNPJ string
	err = h.Pool.QueryRow(ctx,
		`SELECT COALESCE(cnpj_cpf, ''),
		        COALESCE(NULLIF(BTRIM(fantasia), ''), NULLIF(BTRIM(razao_social), ''), '')
		   FROM public.empresa WHERE id = $1`,
		empresaID).Scan(&brutoCNPJ, &nome)
	if err != nil {
		return "", "", errors.New("erro ao consultar empresa")
	}
	cnpj = normalizarDocumento(brutoCNPJ)
	if cnpj == "" {
		return "", "", errors.New("empresa sem CNPJ cadastrado")
	}
	return cnpj, strings.TrimSpace(nome), nil
}

func (h *DocumentosFiscaisHandler) EnviarEmail(w http.ResponseWriter, r *http.Request) {
	empresaID := middleware.GetEmpresaLogada(r)

	var body enviarDocumentoFiscalEmailRequest
	if err := json.NewDecoder(io.LimitReader(r.Body, 1<<20)).Decode(&body); err != nil {
		jsonError(w, "Dados inválidos", http.StatusBadRequest)
		return
	}

	competencia, err := normalizarCompetenciaFiscal(body.Competencia)
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}
	tipo, err := normalizarTipoDocumentoFiscal(body.Tipo)
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}
	nome := strings.TrimSpace(body.Nome)
	if nome == "" || nome == "." || nome == ".." || strings.ContainsAny(nome, `/\:`) || filepath.Base(nome) != nome {
		jsonError(w, "nome de arquivo inválido", http.StatusBadRequest)
		return
	}
	destino, err := emailDestinoValido(body.Email)
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}
	mensagem := strings.TrimSpace(body.Mensagem)
	if len([]rune(mensagem)) > maxMensagemEmailFiscal {
		jsonError(w, fmt.Sprintf("Mensagem muito longa (máx. %d caracteres)", maxMensagemEmailFiscal), http.StatusBadRequest)
		return
	}

	cfg := config.Load()
	if strings.TrimSpace(cfg.SMTPHost) == "" || strings.TrimSpace(cfg.SMTPFrom) == "" {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusServiceUnavailable)
		_ = json.NewEncoder(w).Encode(map[string]string{
			"erro":   "Envio de e-mail não configurado no servidor",
			"codigo": codigoSMTPNaoConfigurado,
		})
		return
	}

	remetente, err := mail.ParseAddress(strings.TrimSpace(cfg.SMTPFrom))
	if err != nil {
		log.Printf("SMTP_FROM inválido: %v", err)
		jsonError(w, "Configuração de e-mail inválida no servidor (SMTP_FROM)", http.StatusInternalServerError)
		return
	}

	cnpj, nomeEmpresa, err := h.dadosEmpresaEmail(r.Context(), empresaID)
	if err != nil {
		jsonError(w, err.Error(), http.StatusBadRequest)
		return
	}

	caminho := filepath.Join(diretorioDocumentosFiscais(cnpj, competencia, tipo), nome)
	info, err := os.Stat(caminho)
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
	if info.Size() > maxDocumentoFiscalBytes {
		jsonError(w, "Arquivo muito grande (máx. 32MB)", http.StatusRequestEntityTooLarge)
		return
	}
	conteudo, err := os.ReadFile(caminho)
	if err != nil {
		jsonError(w, "Erro ao ler o arquivo", http.StatusInternalServerError)
		return
	}

	dataCompetencia, err := time.Parse("200601", competencia)
	if err != nil {
		jsonError(w, "data de competência inválida", http.StatusBadRequest)
		return
	}
	competenciaTexto := dataCompetencia.Format("01/2006")
	assunto := fmt.Sprintf("Documento fiscal %s - %s", tipo, competenciaTexto)
	if nomeEmpresa != "" {
		assunto = fmt.Sprintf("%s - %s", nomeEmpresa, assunto)
	}
	corpo := montarCorpoEmailFiscal(nomeEmpresa, tipo, competenciaTexto, nome, mensagem)

	mensagemEmail, err := montarEmailComAnexo(
		remetente.String(),
		destino,
		assunto,
		corpo,
		nome,
		tipoMimeArquivoFiscal(nome),
		conteudo,
	)
	if err != nil {
		log.Printf("Erro ao montar e-mail do documento fiscal: %v", err)
		jsonError(w, "Erro ao montar o e-mail", http.StatusInternalServerError)
		return
	}

	if err := enviarEmailSMTP(cfg, remetente.Address, destino, mensagemEmail); err != nil {
		log.Printf("Erro ao enviar documento fiscal por e-mail: %v", err)
		jsonError(w, "Erro ao enviar e-mail. Verifique a configuração SMTP do servidor.", http.StatusBadGateway)
		return
	}

	jsonSuccess(w, map[string]interface{}{
		"mensagem": "E-mail enviado com sucesso",
		"email":    destino,
	})
}
