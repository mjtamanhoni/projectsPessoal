package handlers

import "testing"

func TestNormalizarCompetenciaFiscal(t *testing.T) {
	casos := []struct {
		entrada  string
		esperado string
		valido   bool
	}{
		{"2026-12", "202612", true},
		{"2026/12", "202612", true},
		{"202612", "202612", true},
		{"2026-12-15", "202612", true},
		{"2026-1", "", false},
		{"2026-13", "", false},
		{"2026-00", "", false},
		{"", "", false},
		{"abc", "", false},
		{"2026-02-30", "", false},
	}
	for _, c := range casos {
		obtido, err := normalizarCompetenciaFiscal(c.entrada)
		if c.valido {
			if err != nil || obtido != c.esperado {
				t.Fatalf("normalizarCompetenciaFiscal(%q) = %q, %v; esperado %q", c.entrada, obtido, err, c.esperado)
			}
		} else if err == nil {
			t.Fatalf("normalizarCompetenciaFiscal(%q) deveria falhar, obtido %q", c.entrada, obtido)
		}
	}
}

func TestNormalizarTipoDocumentoFiscal(t *testing.T) {
	casos := map[string]string{
		"danfe": "Danfe",
		"DANFE": "Danfe",
		" xml ": "XML",
		"Xml":   "XML",
	}
	for entrada, esperado := range casos {
		obtido, err := normalizarTipoDocumentoFiscal(entrada)
		if err != nil || obtido != esperado {
			t.Fatalf("normalizarTipoDocumentoFiscal(%q) = %q, %v; esperado %q", entrada, obtido, err, esperado)
		}
	}
	if _, err := normalizarTipoDocumentoFiscal("pdf"); err == nil {
		t.Fatal("normalizarTipoDocumentoFiscal(pdf) deveria falhar")
	}
}

func TestSanitizarNomeArquivoFiscal(t *testing.T) {
	casos := map[string]string{
		`C:\fakepath\nfe 123.xml`: "nfe 123.xml",
		"../nota:1?.pdf":          "nota-1-.pdf",
		"  nome.png  ":            "nome.png",
	}
	for entrada, esperado := range casos {
		if obtido := sanitizarNomeArquivoFiscal(entrada); obtido != esperado {
			t.Fatalf("sanitizarNomeArquivoFiscal(%q) = %q; esperado %q", entrada, obtido, esperado)
		}
	}
}

func TestValidarArquivoDocumentoFiscal(t *testing.T) {
	pdf := []byte("%PDF-1.7 conteudo")
	xml := []byte("<?xml version=\"1.0\"?><nfeProc/>")
	if err := validarArquivoDocumentoFiscal("nota.pdf", "Danfe", pdf); err != nil {
		t.Fatalf("PDF valido rejeitado: %v", err)
	}
	if err := validarArquivoDocumentoFiscal("nota.xml", "XML", xml); err != nil {
		t.Fatalf("XML valido rejeitado: %v", err)
	}
	if err := validarArquivoDocumentoFiscal("nota.pdf", "XML", pdf); err == nil {
		t.Fatal("PDF como XML deveria falhar")
	}
	if err := validarArquivoDocumentoFiscal("nota.xml", "Danfe", xml); err == nil {
		t.Fatal("XML como Danfe deveria falhar")
	}
	if err := validarArquivoDocumentoFiscal("nota.pdf", "Danfe", []byte("nao e pdf")); err == nil {
		t.Fatal("PDF invalido deveria falhar")
	}
}
