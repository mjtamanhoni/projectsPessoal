package handlers

import (
	"bytes"
	"encoding/base64"
	"io"
	"mime"
	"mime/multipart"
	"net/mail"
	"strings"
	"testing"
)

func TestEmailDestinoValido(t *testing.T) {
	casos := []struct {
		entrada  string
		esperado string
		valido   bool
	}{
		{"destino@exemplo.com", "destino@exemplo.com", true},
		{"  destino@exemplo.com  ", "destino@exemplo.com", true},
		{"", "", false},
		{"sem-arroba", "", false},
		{"Nome <destino@exemplo.com>", "", false},
		{"destino@exemplo.com\r\nBcc: outro@exemplo.com", "", false},
		{strings.Repeat("a", 200) + "@exemplo.com", "", false},
	}
	for _, c := range casos {
		obtido, err := emailDestinoValido(c.entrada)
		if c.valido {
			if err != nil || obtido != c.esperado {
				t.Fatalf("emailDestinoValido(%q) = %q, %v; esperado %q", c.entrada, obtido, err, c.esperado)
			}
		} else if err == nil {
			t.Fatalf("emailDestinoValido(%q) deveria falhar, obtido %q", c.entrada, obtido)
		}
	}
}

func TestTipoMimeArquivoFiscal(t *testing.T) {
	casos := map[string]string{
		"nota.pdf":   "application/pdf",
		"nota.PDF":   "application/pdf",
		"imagem.png": "image/png",
		"foto.jpg":   "image/jpeg",
		"foto.jpeg":  "image/jpeg",
		"nfe.xml":    "application/xml",
		"outro.txt":  "application/octet-stream",
	}
	for entrada, esperado := range casos {
		if obtido := tipoMimeArquivoFiscal(entrada); obtido != esperado {
			t.Fatalf("tipoMimeArquivoFiscal(%q) = %q; esperado %q", entrada, obtido, esperado)
		}
	}
}

func TestMontarCorpoEmailFiscal(t *testing.T) {
	corpo := montarCorpoEmailFiscal("Empresa Teste", "Danfe", "12/2026", "nota.pdf", "Segue a nota do mês.")
	for _, trecho := range []string{"Empresa Teste", "nota.pdf", "Danfe", "12/2026", "Segue a nota do mês.", "Enviado pelo Gestor."} {
		if !strings.Contains(corpo, trecho) {
			t.Fatalf("corpo do e-mail não contém %q: %q", trecho, corpo)
		}
	}
	semMensagem := montarCorpoEmailFiscal("", "XML", "01/2026", "nfe.xml", "")
	if !strings.Contains(semMensagem, "nfe.xml") || !strings.Contains(semMensagem, "XML") {
		t.Fatalf("corpo sem mensagem inválido: %q", semMensagem)
	}
}

func TestMontarEmailComAnexo(t *testing.T) {
	conteudo := []byte("%PDF-1.7 conteudo do documento fiscal")
	msg, err := montarEmailComAnexo(
		"Empresa Teste <empresa@exemplo.com>",
		"destino@exemplo.com",
		"Documento fiscal Danfe - 12/2026",
		"Olá,\r\n\r\nSegue em anexo o documento fiscal.",
		"nota 123.pdf",
		tipoMimeArquivoFiscal("nota 123.pdf"),
		conteudo,
	)
	if err != nil {
		t.Fatalf("montarEmailComAnexo falhou: %v", err)
	}

	mensagem, err := mail.ReadMessage(bytes.NewReader(msg))
	if err != nil {
		t.Fatalf("mensagem não é um e-mail válido: %v", err)
	}
	if mensagem.Header.Get("To") != "destino@exemplo.com" {
		t.Fatalf("To inesperado: %q", mensagem.Header.Get("To"))
	}
	assunto, err := new(mime.WordDecoder).DecodeHeader(mensagem.Header.Get("Subject"))
	if err != nil || assunto != "Documento fiscal Danfe - 12/2026" {
		t.Fatalf("Subject inesperado: %q, %v", assunto, err)
	}

	tipoMidia, params, err := mime.ParseMediaType(mensagem.Header.Get("Content-Type"))
	if err != nil || tipoMidia != "multipart/mixed" {
		t.Fatalf("Content-Type inesperado: %q, %v", tipoMidia, err)
	}
	leitor := multipart.NewReader(mensagem.Body, params["boundary"])

	parteTexto, err := leitor.NextPart()
	if err != nil {
		t.Fatalf("parte de texto ausente: %v", err)
	}
	textoBase64, err := io.ReadAll(parteTexto)
	if err != nil {
		t.Fatalf("erro ao ler texto: %v", err)
	}
	texto, err := base64.StdEncoding.DecodeString(semQuebras(string(textoBase64)))
	if err != nil || !strings.Contains(string(texto), "Segue em anexo") {
		t.Fatalf("corpo do e-mail inválido: %q, %v", string(texto), err)
	}

	parteAnexo, err := leitor.NextPart()
	if err != nil {
		t.Fatalf("anexo ausente: %v", err)
	}
	if parteAnexo.FileName() != "nota 123.pdf" {
		t.Fatalf("nome do anexo inesperado: %q", parteAnexo.FileName())
	}
	tipoAnexo, _, err := mime.ParseMediaType(parteAnexo.Header.Get("Content-Type"))
	if err != nil || tipoAnexo != "application/pdf" {
		t.Fatalf("Content-Type do anexo inesperado: %q, %v", tipoAnexo, err)
	}
	anexoBase64, err := io.ReadAll(parteAnexo)
	if err != nil {
		t.Fatalf("erro ao ler anexo: %v", err)
	}
	anexo, err := base64.StdEncoding.DecodeString(semQuebras(string(anexoBase64)))
	if err != nil {
		t.Fatalf("base64 inválido no anexo: %v", err)
	}
	if !bytes.Equal(anexo, conteudo) {
		t.Fatalf("conteúdo do anexo difere do original")
	}
	if _, err := leitor.NextPart(); err != io.EOF {
		t.Fatalf("deveria haver apenas duas partes, erro: %v", err)
	}
}

func semQuebras(valor string) string {
	return strings.NewReplacer("\r", "", "\n", "").Replace(valor)
}
