package handlers

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"image"
	stddraw "image/draw"
	"image/jpeg"
	_ "image/png"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"golang.org/x/image/draw"
	_ "golang.org/x/image/webp"

	"gestor-server/config"
	"gestor-server/middleware"
)

const fotosBasePadrao = "Produtos de Venda Padrao"

type fotoVariante struct {
	Nome string
	Lado int
}

var variantesFotoPadrao = []fotoVariante{
	{Nome: "original", Lado: 1600},
	{Nome: "exibicao", Lado: 800},
	{Nome: "miniatura", Lado: 400},
}

func valorString(v *string) string {
	if v == nil {
		return ""
	}
	return *v
}

// removerFotoVariantes apaga a imagem informada e as tres variantes
// (original, exibicao, miniatura) geradas a partir do mesmo codigo.
func removerFotoVariantes(fotosDir, rel string) {
	if rel == "" {
		return
	}
	abs := filepath.Join(fotosDir, filepath.FromSlash(rel))
	dir := filepath.Dir(abs)
	base := filepath.Base(abs)
	ext := filepath.Ext(base)
	stem := strings.TrimSuffix(base, ext)
	for _, v := range variantesFotoPadrao {
		if strings.HasSuffix(stem, "-"+v.Nome) {
			stem = strings.TrimSuffix(stem, "-"+v.Nome)
			break
		}
	}
	for _, v := range variantesFotoPadrao {
		os.Remove(filepath.Join(dir, stem+"-"+v.Nome+".jpg"))
	}
	os.Remove(abs)
}

// fotoQuadrada recorta o centro da imagem em um quadrado e redimensiona
// para o lado informado usando interpolacao de alta qualidade.
func fotoQuadrada(origem image.Image, lado int) *image.RGBA {
	b := origem.Bounds()
	w, h := b.Dx(), b.Dy()
	var recorte image.Rectangle
	if w > h {
		x0 := b.Min.X + (w-h)/2
		recorte = image.Rect(x0, b.Min.Y, x0+h, b.Max.Y)
	} else {
		y0 := b.Min.Y + (h-w)/2
		recorte = image.Rect(b.Min.X, y0, b.Max.X, y0+w)
	}

	destino := image.NewRGBA(image.Rect(0, 0, lado, lado))
	stddraw.Draw(destino, destino.Bounds(), image.White, image.Point{}, stddraw.Src)
	draw.CatmullRom.Scale(destino, destino.Bounds(), origem, recorte, draw.Over, nil)
	return destino
}

// ProdutoVendaFotoSalvar grava a foto de um produto de venda do catalogo
// padrao. As imagens ficam em FotosDir/<fotosBasePadrao>/<cnpj>/ e sao
// geradas em tres tamanhos quadrados: original (1600), exibicao (800) e
// miniatura (400). O caminho da original e salvo em padrao.produto_venda.foto.
func (h *PadraoHandler) ProdutoVendaFotoSalvar(w http.ResponseWriter, r *http.Request) {
	empresaID := middleware.GetEmpresaLogada(r)

	var req struct {
		ID   int    `json:"id"`
		Foto string `json:"foto"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		jsonError(w, "JSON invalido", http.StatusBadRequest)
		return
	}
	if req.ID <= 0 {
		jsonError(w, "ID do produto de venda obrigatorio", http.StatusBadRequest)
		return
	}

	var codigo int
	var fotoAtual *string
	if err := h.Pool.QueryRow(r.Context(),
		`SELECT codigo, foto FROM padrao.produto_venda WHERE codigo = $1`,
		req.ID).Scan(&codigo, &fotoAtual); err != nil {
		jsonError(w, "Produto de venda padrao nao encontrado", http.StatusNotFound)
		return
	}

	var cnpj string
	if err := h.Pool.QueryRow(r.Context(),
		`SELECT COALESCE(NULLIF(regexp_replace(COALESCE(cnpj_cpf, ''), '[^0-9]', '', 'g'), ''), 'empresa-' || id::text)
		   FROM public.empresa WHERE id = $1`,
		empresaID).Scan(&cnpj); err != nil {
		jsonError(w, "Empresa nao encontrada", http.StatusNotFound)
		return
	}

	fotosDir := config.Load().FotosDir
	antigo := valorString(fotoAtual)

	if req.Foto == "" {
		removerFotoVariantes(fotosDir, antigo)
		if _, err := h.Pool.Exec(r.Context(),
			`UPDATE padrao.produto_venda SET foto = NULL WHERE codigo = $1`, req.ID); err != nil {
			jsonError(w, err.Error(), http.StatusInternalServerError)
			return
		}
		jsonSuccess(w, map[string]interface{}{"mensagem": "Foto removida com sucesso"})
		return
	}

	raw := req.Foto
	if idx := strings.Index(raw, ","); idx >= 0 {
		raw = raw[idx+1:]
	}
	data, err := base64.StdEncoding.DecodeString(strings.TrimSpace(raw))
	if err != nil {
		jsonError(w, "Imagem invalida (base64)", http.StatusBadRequest)
		return
	}
	if len(data) > 15*1024*1024 {
		jsonError(w, "Imagem muito grande (max. 15MB)", http.StatusBadRequest)
		return
	}
	if detectFotoExt(data) == "" {
		jsonError(w, "Formato de imagem invalido (use JPG, PNG ou WEBP)", http.StatusBadRequest)
		return
	}

	origem, _, err := image.Decode(bytes.NewReader(data))
	if err != nil {
		jsonError(w, "Nao foi possivel ler a imagem", http.StatusBadRequest)
		return
	}

	subDir := filepath.Join(fotosDir, fotosBasePadrao, cnpj)
	if err := os.MkdirAll(subDir, 0755); err != nil {
		jsonError(w, "Erro ao criar diretorio de uploads", http.StatusInternalServerError)
		return
	}

	base := sanitizarNomeArquivo(strconv.Itoa(codigo))
	relOriginal := filepath.ToSlash(filepath.Join(fotosBasePadrao, cnpj, base+"-original.jpg"))
	if antigo != "" && antigo != relOriginal {
		removerFotoVariantes(fotosDir, antigo)
	}

	for _, v := range variantesFotoPadrao {
		quadrada := fotoQuadrada(origem, v.Lado)
		var buf bytes.Buffer
		if err := jpeg.Encode(&buf, quadrada, &jpeg.Options{Quality: 95}); err != nil {
			jsonError(w, "Erro ao converter a imagem", http.StatusInternalServerError)
			return
		}
		caminho := filepath.Join(subDir, base+"-"+v.Nome+".jpg")
		if err := os.WriteFile(caminho, buf.Bytes(), 0644); err != nil {
			jsonError(w, "Erro ao gravar a imagem", http.StatusInternalServerError)
			return
		}
	}

	if _, err := h.Pool.Exec(r.Context(),
		`UPDATE padrao.produto_venda SET foto = $1 WHERE codigo = $2`,
		relOriginal, req.ID); err != nil {
		jsonError(w, err.Error(), http.StatusInternalServerError)
		return
	}

	jsonSuccess(w, map[string]interface{}{
		"mensagem": "Foto salva com sucesso",
		"foto":     relOriginal,
		"largura":  origem.Bounds().Dx(),
		"altura":   origem.Bounds().Dy(),
	})
}
