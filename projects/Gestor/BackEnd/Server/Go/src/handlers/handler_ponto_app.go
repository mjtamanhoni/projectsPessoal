package handlers

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"image"
	_ "image/jpeg"
	_ "image/png"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"

	"gestor-server/config"
	"gestor-server/database"
	"gestor-server/middleware"
)

const pontoAppFotoMax = 300000

type pontoAppUsuario struct {
	EmpresaID int
	ID        int
	Nome      string
	Email     string
	CPF       string
	Celular   string
	Endereco  string
	FotoRosto string
	Avatar    string
}

type faceHash struct {
	a uint64
	d uint64
}

func (h *PontoHandler) usuarioApp(r *http.Request) (*pontoAppUsuario, error) {
	empresaID := middleware.GetEmpresaLogada(r)
	usuarioID := middleware.GetUserID(r)
	if usuarioID <= 0 {
		return nil, pgx.ErrNoRows
	}

	var u pontoAppUsuario
	err := h.Pool.QueryRow(r.Context(), `
		SELECT empresa_id, id, nome, COALESCE(email, ''), COALESCE(cpf, ''),
		       COALESCE(celular, ''), COALESCE(endereco, ''),
		       COALESCE(foto_rosto, ''), COALESCE(avatar, '')
		FROM public.usuario
		WHERE empresa_id = $1 AND id = $2`,
		empresaID, usuarioID).Scan(
		&u.EmpresaID, &u.ID, &u.Nome, &u.Email, &u.CPF,
		&u.Celular, &u.Endereco, &u.FotoRosto, &u.Avatar,
	)
	if err != nil {
		return nil, err
	}
	return &u, nil
}

// normalizarFotoBase64 aceita data URL ou base64 puro e devolve a imagem
// pronta para gravar (data URL, como o frontend web ja faz), os bytes
// decodificados e a extensao detectada.
func normalizarFotoBase64(raw string) (string, []byte, string, error) {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return "", nil, "", errors.New("foto obrigatoria")
	}

	mime := "image/jpeg"
	if strings.HasPrefix(raw, "data:") {
		if idx := strings.Index(raw, ";base64,"); idx >= 0 {
			mime = raw[5:idx]
			raw = raw[idx+8:]
		} else if idx := strings.Index(raw, ","); idx >= 0 {
			mime = raw[5:idx]
			raw = raw[idx+1:]
		}
	} else if idx := strings.Index(raw, ","); idx >= 0 {
		raw = raw[idx+1:]
	}

	raw = strings.ReplaceAll(raw, "\n", "")
	raw = strings.ReplaceAll(raw, "\r", "")
	raw = strings.ReplaceAll(raw, " ", "")

	data, err := base64.StdEncoding.DecodeString(raw)
	if err != nil {
		data, err = base64.RawStdEncoding.DecodeString(raw)
	}
	if err != nil || len(data) == 0 {
		return "", nil, "", errors.New("imagem invalida (base64)")
	}

	ext := detectFotoExt(data)
	switch ext {
	case ".jpg":
		mime = "image/jpeg"
	case ".png":
		mime = "image/png"
	case ".webp":
		mime = "image/webp"
	default:
		return "", nil, "", errors.New("formato de imagem invalido (use JPG ou PNG)")
	}

	return "data:" + mime + ";base64," + raw, data, ext, nil
}

// salvarAvatarPonto grava a foto do rosto como foto do sistema (avatar do
// usuario), no mesmo formato usado pelo perfil web:
// Fotos/Avatares/{empresa_id}/{usuario_id}_{timestamp}.{ext}, devolvendo o
// caminho relativo (para gravar em usuario.avatar) e o caminho completo.
func (h *PontoHandler) salvarAvatarPonto(empresaID, usuarioID int, data []byte, ext string) (string, string, error) {
	if ext == "" {
		ext = detectFotoExt(data)
	}
	if ext == "" {
		return "", "", errors.New("formato de imagem invalido")
	}
	empresaDir := strconv.Itoa(empresaID)
	subDir := filepath.Join(config.Load().FotosDir, "Avatares", empresaDir)
	if err := os.MkdirAll(subDir, 0755); err != nil {
		return "", "", err
	}
	nomeArquivo := fmt.Sprintf("%d_%d%s", usuarioID, time.Now().UnixNano(), ext)
	caminho := filepath.Join(subDir, nomeArquivo)
	if err := os.WriteFile(caminho, data, 0644); err != nil {
		return "", "", err
	}
	relativo := filepath.ToSlash(filepath.Join("Avatares", empresaDir, nomeArquivo))
	return relativo, caminho, nil
}

func apagarArquivoFoto(caminho string) {
	if strings.TrimSpace(caminho) != "" {
		_ = os.Remove(caminho)
	}
}

func apagarAvatarRelativo(relativo string) {
	relativo = strings.TrimSpace(relativo)
	if relativo == "" {
		return
	}
	normalizado := filepath.ToSlash(relativo)
	if !strings.HasPrefix(normalizado, "Avatares/") {
		return
	}
	apagarArquivoFoto(filepath.Join(config.Load().FotosDir, filepath.FromSlash(normalizado)))
}

func (h *PontoHandler) PontoAppCadastro(w http.ResponseWriter, r *http.Request) {
	var body struct {
		Empresa    string `json:"empresa"`
		CPF        string `json:"cpf"`
		Nome       string `json:"nome"`
		Celular    string `json:"celular"`
		Email      string `json:"email"`
		Senha      string `json:"senha"`
		Endereco   string `json:"endereco"`
		FotoRosto  string `json:"foto_rosto"`
		FotoPerfil string `json:"foto_perfil"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		jsonError(w, "JSON invalido", http.StatusBadRequest)
		return
	}

	cpf := soDigitos(body.CPF)
	if len(cpf) != 11 {
		jsonError(w, "CPF deve ter 11 digitos", http.StatusBadRequest)
		return
	}

	nome := strings.TrimSpace(body.Nome)
	if len(nome) < 2 || len(nome) > 100 {
		jsonError(w, "Nome deve ter entre 2 e 100 caracteres", http.StatusBadRequest)
		return
	}

	email := strings.TrimSpace(body.Email)
	if len(email) > 100 || !emailPerfilRe.MatchString(email) {
		jsonError(w, "E-mail invalido", http.StatusBadRequest)
		return
	}

	senha := strings.TrimSpace(body.Senha)
	if len(senha) < 4 || len(senha) > 100 {
		jsonError(w, "Senha deve ter entre 4 e 100 caracteres", http.StatusBadRequest)
		return
	}

	celular := soDigitos(body.Celular)
	if len(celular) < 10 || len(celular) > 11 {
		jsonError(w, "Celular invalido", http.StatusBadRequest)
		return
	}

	endereco := strings.TrimSpace(body.Endereco)
	if len(endereco) > 200 {
		jsonError(w, "Endereco deve ter no maximo 200 caracteres", http.StatusBadRequest)
		return
	}

	fotoURL, fotoBytes, fotoExt, err := normalizarFotoBase64(body.FotoRosto)
	if err != nil {
		jsonError(w, "Foto do rosto: "+err.Error(), http.StatusBadRequest)
		return
	}
	if len(fotoBytes) > 1024*1024 {
		jsonError(w, "Foto do rosto muito grande (maximo 1 MB)", http.StatusBadRequest)
		return
	}

	// A foto de perfil (avatar) pode vir em qualidade maior que a foto usada na
	// conferencia do ponto; quando presente, ela e gravada no disco no lugar da
	// imagem reduzida, deixando os avatares mais nitidos.
	avatarBytes, avatarExt := fotoBytes, fotoExt
	if strings.TrimSpace(body.FotoPerfil) != "" {
		_, perfilBytes, perfilExt, pErr := normalizarFotoBase64(body.FotoPerfil)
		if pErr != nil {
			jsonError(w, "Foto de perfil: "+pErr.Error(), http.StatusBadRequest)
			return
		}
		if len(perfilBytes) > 2*1024*1024 {
			jsonError(w, "Foto de perfil muito grande (maximo 2 MB)", http.StatusBadRequest)
			return
		}
		avatarBytes, avatarExt = perfilBytes, perfilExt
	}

	documento := normalizarDocumento(body.Empresa)
	if documento == "" {
		jsonError(w, "Informe o CNPJ da empresa", http.StatusBadRequest)
		return
	}

	var empresaID int
	err = h.Pool.QueryRow(r.Context(), `
		SELECT id FROM public.empresa
		WHERE upper(regexp_replace(cnpj_cpf, '[^0-9A-Za-z]', '', 'g')) = $1`,
		documento).Scan(&empresaID)
	if err != nil {
		jsonError(w, "Empresa nao encontrada para o CNPJ informado", http.StatusNotFound)
		return
	}

	var status int
	if err := h.Pool.QueryRow(r.Context(),
		`SELECT status FROM public.empresa WHERE id = $1`, empresaID).Scan(&status); err != nil {
		jsonError(w, "Empresa nao encontrada", http.StatusNotFound)
		return
	}
	if status != 1 {
		jsonError(w, "Empresa indisponivel para cadastro", http.StatusForbidden)
		return
	}

	tx, err := h.Pool.Begin(r.Context())
	if err != nil {
		jsonError(w, "Erro interno", http.StatusInternalServerError)
		return
	}
	defer tx.Rollback(r.Context())

	// Se o CPF ja estiver cadastrado na empresa, atualiza os dados do proprio
	// usuario; caso contrario, cria um novo usuario sem permissoes (apenas para
	// marcar o ponto). Contas administrativas nunca sao sobrescritas por aqui.
	var usuarioID int
	var isSuperadmin bool
	err = tx.QueryRow(r.Context(), `
		SELECT id, is_superadmin FROM public.usuario
		WHERE empresa_id = $1
		  AND regexp_replace(COALESCE(cpf, ''), '[^0-9]', '', 'g') = $2
		LIMIT 1`, empresaID, cpf).Scan(&usuarioID, &isSuperadmin)
	if err != nil && !errors.Is(err, pgx.ErrNoRows) {
		jsonError(w, "Erro ao validar cadastro", http.StatusInternalServerError)
		return
	}

	var avatarAntigo string
	var avatarNovoPath string

	if err == nil {
		// CPF ja cadastrado: atualiza as informacoes levadas no formulario.
		if isSuperadmin {
			jsonError(w, "Este CPF pertence a uma conta administrativa e nao pode ser atualizado por aqui", http.StatusForbidden)
			return
		}

		var emailOutro int
		eErr := tx.QueryRow(r.Context(), `
			SELECT 1 FROM public.usuario
			WHERE empresa_id = $1 AND upper(email) = upper($2) AND id <> $3
			LIMIT 1`, empresaID, email, usuarioID).Scan(&emailOutro)
		if eErr == nil {
			jsonError(w, "Este e-mail ja esta em uso por outro cadastro", http.StatusConflict)
			return
		}
		if !errors.Is(eErr, pgx.ErrNoRows) {
			jsonError(w, "Erro ao validar e-mail", http.StatusInternalServerError)
			return
		}

		_ = tx.QueryRow(r.Context(), `
			SELECT COALESCE(avatar, '') FROM public.usuario
			WHERE empresa_id = $1 AND id = $2`, empresaID, usuarioID).Scan(&avatarAntigo)

		avatarRel, avatarPath, aErr := h.salvarAvatarPonto(empresaID, usuarioID, avatarBytes, avatarExt)
		if aErr != nil {
			jsonError(w, "Erro ao salvar foto do sistema", http.StatusInternalServerError)
			return
		}

		if _, err := tx.Exec(r.Context(), `
			UPDATE public.usuario
			SET nome = $1, email = $2, senha = $3, celular = $4,
			    endereco = $5, foto_rosto = $6, avatar = $7, updated_at = NOW()
			WHERE empresa_id = $8 AND id = $9`,
			nome, email, hashSenhaBcrypt(senha), celular,
			endereco, fotoURL, avatarRel, empresaID, usuarioID); err != nil {
			apagarArquivoFoto(avatarPath)
			jsonError(w, "Erro ao atualizar cadastro: "+err.Error(), http.StatusInternalServerError)
			return
		}
		avatarNovoPath = avatarPath
	} else {
		// CPF novo: garante e-mail unico e cria usuario sem permissoes.
		var emailOutro int
		eErr := tx.QueryRow(r.Context(), `
			SELECT 1 FROM public.usuario
			WHERE empresa_id = $1 AND upper(email) = upper($2)
			LIMIT 1`, empresaID, email).Scan(&emailOutro)
		if eErr == nil {
			jsonError(w, "Ja existe um cadastro com este e-mail", http.StatusConflict)
			return
		}
		if !errors.Is(eErr, pgx.ErrNoRows) {
			jsonError(w, "Erro ao validar e-mail", http.StatusInternalServerError)
			return
		}

		usuarioID, err = database.GerarID(r.Context(), tx, empresaID, "usuario")
		if err != nil {
			jsonError(w, "Erro ao gerar ID: "+err.Error(), http.StatusInternalServerError)
			return
		}

		avatarRel, avatarPath, aErr := h.salvarAvatarPonto(empresaID, usuarioID, avatarBytes, avatarExt)
		if aErr != nil {
			jsonError(w, "Erro ao salvar foto do sistema", http.StatusInternalServerError)
			return
		}

		if _, err := tx.Exec(r.Context(), `
			INSERT INTO public.usuario
				(empresa_id, id, nome, email, senha, cpf, celular, endereco,
				 foto_rosto, avatar, is_superadmin, status, created_at, updated_at)
			VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,FALSE,1,NOW(),NOW())`,
			empresaID, usuarioID, nome, email, hashSenhaBcrypt(senha),
			cpf, celular, endereco, fotoURL, avatarRel); err != nil {
			apagarArquivoFoto(avatarPath)
			jsonError(w, "Erro ao criar cadastro: "+err.Error(), http.StatusInternalServerError)
			return
		}
		avatarNovoPath = avatarPath
	}

	if err := tx.Commit(r.Context()); err != nil {
		apagarArquivoFoto(avatarNovoPath)
		jsonError(w, "Erro ao criar cadastro", http.StatusInternalServerError)
		return
	}
	apagarAvatarRelativo(avatarAntigo)

	token, err := middleware.GerarToken(usuarioID, empresaID, empresaID, false)
	if err != nil {
		jsonError(w, "Erro ao gerar sessao", http.StatusInternalServerError)
		return
	}

	jsonSuccess(w, map[string]interface{}{
		"id":             usuarioID,
		"nome":           nome,
		"email":          email,
		"usuario":        nome,
		"cpf":            cpf,
		"celular":        celular,
		"endereco":       endereco,
		"token":          token,
		"empresa":        empresaID,
		"is_superadmin":  false,
		"tem_foto_rosto": true,
		"empresa_info":   montarEmpresaInfo(r.Context(), h.Pool, empresaID),
	})
}

func (h *PontoHandler) PontoAppPerfil(w http.ResponseWriter, r *http.Request) {
	u, err := h.usuarioApp(r)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			jsonError(w, "Usuario nao encontrado", http.StatusNotFound)
		} else {
			jsonError(w, "Erro ao carregar perfil", http.StatusInternalServerError)
		}
		return
	}

	var empresaNome string
	_ = h.Pool.QueryRow(r.Context(),
		`SELECT COALESCE(NULLIF(fantasia, ''), razao_social, '') FROM public.empresa WHERE id = $1`,
		u.EmpresaID).Scan(&empresaNome)

	jsonSuccess(w, map[string]interface{}{
		"id":             u.ID,
		"empresa_id":     u.EmpresaID,
		"empresa_nome":   empresaNome,
		"nome":           u.Nome,
		"email":          u.Email,
		"cpf":            u.CPF,
		"celular":        u.Celular,
		"endereco":       u.Endereco,
		"avatar":         u.Avatar,
		"tem_foto_rosto": strings.TrimSpace(u.FotoRosto) != "",
	})
}

func (h *PontoHandler) PontoAppPerfilAtualizar(w http.ResponseWriter, r *http.Request) {
	u, err := h.usuarioApp(r)
	if err != nil {
		jsonError(w, "Usuario nao encontrado", http.StatusNotFound)
		return
	}

	var body struct {
		Celular    *string `json:"celular"`
		Endereco   *string `json:"endereco"`
		FotoRosto  string  `json:"foto_rosto"`
		FotoPerfil string  `json:"foto_perfil"`
		Senha      string  `json:"senha"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		jsonError(w, "JSON invalido", http.StatusBadRequest)
		return
	}

	celular := u.Celular
	if body.Celular != nil {
		// Vazio significa "manter o atual": assim a foto pode ser salva sem
		// obrigar o reenvio do celular (que pode nao existir no cadastro).
		if novo := soDigitos(*body.Celular); novo != "" {
			if len(novo) < 10 || len(novo) > 11 {
				jsonError(w, "Celular invalido", http.StatusBadRequest)
				return
			}
			celular = novo
		}
	}

	endereco := u.Endereco
	if body.Endereco != nil {
		endereco = strings.TrimSpace(*body.Endereco)
		if len(endereco) > 200 {
			jsonError(w, "Endereco deve ter no maximo 200 caracteres", http.StatusBadRequest)
			return
		}
	}

	novaFoto := strings.TrimSpace(body.FotoRosto) != "" || strings.TrimSpace(body.FotoPerfil) != ""

	foto := u.FotoRosto
	avatar := u.Avatar
	avatarPathNovo := ""
	if novaFoto {
		// Trocar a foto de perfil e uma acao sensivel: confirma a senha atual
		// (ou o PIN, quando a conta usa PIN) antes de gravar qualquer coisa.
		if strings.TrimSpace(body.Senha) == "" {
			jsonError(w, "Informe a senha atual para trocar a foto de perfil", http.StatusBadRequest)
			return
		}
		var senhaHash, pinHash string
		if err := h.Pool.QueryRow(r.Context(), `
			SELECT COALESCE(senha, ''), COALESCE(pin, '')
			FROM public.usuario WHERE empresa_id = $1 AND id = $2`,
			u.EmpresaID, u.ID).Scan(&senhaHash, &pinHash); err != nil {
			jsonError(w, "Erro ao validar senha", http.StatusInternalServerError)
			return
		}
		senhaConfere := false
		if senhaHash != "" {
			senhaConfere = verificarSenha(body.Senha, senhaHash)
		} else if pinHash != "" {
			senhaConfere = verificarSenha(body.Senha, pinHash)
		}
		if !senhaConfere {
			jsonError(w, "Senha atual invalida", http.StatusForbidden)
			return
		}

		var avatarBytes []byte
		var avatarExt string
		if strings.TrimSpace(body.FotoRosto) != "" {
			fotoURL, fotoBytes, fotoExt, err := normalizarFotoBase64(body.FotoRosto)
			if err != nil {
				jsonError(w, "Foto do rosto: "+err.Error(), http.StatusBadRequest)
				return
			}
			if len(fotoBytes) > 1024*1024 {
				jsonError(w, "Foto do rosto muito grande (maximo 1 MB)", http.StatusBadRequest)
				return
			}
			foto = fotoURL
			avatarBytes, avatarExt = fotoBytes, fotoExt
		}
		if strings.TrimSpace(body.FotoPerfil) != "" {
			_, perfilBytes, perfilExt, pErr := normalizarFotoBase64(body.FotoPerfil)
			if pErr != nil {
				jsonError(w, "Foto de perfil: "+pErr.Error(), http.StatusBadRequest)
				return
			}
			if len(perfilBytes) > 2*1024*1024 {
				jsonError(w, "Foto de perfil muito grande (maximo 2 MB)", http.StatusBadRequest)
				return
			}
			avatarBytes, avatarExt = perfilBytes, perfilExt
		}
		if len(avatarBytes) > 0 {
			avatarRel, avatarPath, aErr := h.salvarAvatarPonto(u.EmpresaID, u.ID, avatarBytes, avatarExt)
			if aErr != nil {
				jsonError(w, "Erro ao salvar foto do sistema", http.StatusInternalServerError)
				return
			}
			avatar = avatarRel
			avatarPathNovo = avatarPath
		}
	}

	if _, err := h.Pool.Exec(r.Context(), `
		UPDATE public.usuario
		SET celular = $1, endereco = $2, foto_rosto = $3, avatar = $4, updated_at = NOW()
		WHERE empresa_id = $5 AND id = $6`,
		celular, endereco, nullStr(foto), nullStr(avatar), u.EmpresaID, u.ID); err != nil {
		apagarArquivoFoto(avatarPathNovo)
		jsonError(w, "Erro ao salvar perfil", http.StatusInternalServerError)
		return
	}
	if avatarPathNovo != "" {
		apagarAvatarRelativo(u.Avatar)
	}

	jsonSuccess(w, map[string]interface{}{
		"mensagem":       "Perfil atualizado com sucesso",
		"celular":        celular,
		"endereco":       endereco,
		"avatar":         avatar,
		"tem_foto_rosto": strings.TrimSpace(foto) != "",
	})
}

func (h *PontoHandler) PontoAppStatus(w http.ResponseWriter, r *http.Request) {
	empresaID := middleware.GetEmpresaLogada(r)
	u, err := h.usuarioApp(r)
	if err != nil {
		jsonError(w, "Usuario nao encontrado", http.StatusNotFound)
		return
	}

	data := time.Now()
	if raw := strings.TrimSpace(r.URL.Query().Get("data")); raw != "" {
		parsed, err := time.Parse("2006-01-02", raw)
		if err != nil {
			jsonError(w, "Data invalida", http.StatusBadRequest)
			return
		}
		data = parsed
	}

	tx, err := h.Pool.Begin(r.Context())
	if err != nil {
		jsonError(w, "Erro interno", http.StatusInternalServerError)
		return
	}
	defer tx.Rollback(r.Context())

	esperado, ultimo, err := h.buscarUltimoPonto(r.Context(), tx, empresaID, u.ID, data)
	if err != nil {
		jsonError(w, err.Error(), http.StatusInternalServerError)
		return
	}

	resp := pontoProximoResponse{Tipo: esperado}
	if ultimo != nil {
		resp.Ultimo = &pontoUltimoInfo{
			ID:   ultimo.ID,
			Data: ultimo.Data.Format("2006-01-02"),
			Hora: ultimo.Hora.Format("15:04"),
			Tipo: ultimo.Tipo,
		}
		if ultimo.Tipo == "E" && ultimo.Data.Before(data) {
			resp.DiaEmAberto = true
			resp.DataEmAberto = ultimo.Data.Format("2006-01-02")
			resp.HoraSugeridaFechamento = horaSugeridaFechamento(ultimo.Hora)
		}
	}

	jsonSuccess(w, resp)
}

func (h *PontoHandler) PontoAppLancamentos(w http.ResponseWriter, r *http.Request) {
	empresaID := middleware.GetEmpresaLogada(r)
	u, err := h.usuarioApp(r)
	if err != nil {
		jsonError(w, "Usuario nao encontrado", http.StatusNotFound)
		return
	}

	agora := time.Now()
	ano := parseInt(r.URL.Query().Get("ano"), agora.Year())
	mes := parseInt(r.URL.Query().Get("mes"), int(agora.Month()))
	if ano <= 0 {
		ano = agora.Year()
	}
	if mes < 1 || mes > 12 {
		mes = int(agora.Month())
	}
	inicio := time.Date(ano, time.Month(mes), 1, 0, 0, 0, 0, time.Local)
	fim := inicio.AddDate(0, 1, 0)

	rows, err := h.Pool.Query(r.Context(), `
		SELECT pl.id, pl.empresa_id, pl.usuario_id, pl.cliente_id, pl.servico_id,
			pl.valor_hora::float8 AS valor_hora,
			pl.data_servico::text AS data_servico,
			pl.hora_lancamento::text AS hora_lancamento,
			trim(pl.tipo_lancamento) AS tipo_lancamento,
			pl.observacoes, pl.status, pl.created_at, pl.updated_at,
			pl.latitude::float8 AS latitude, pl.longitude::float8 AS longitude,
			(pl.foto IS NOT NULL AND pl.foto <> '') AS tem_foto,
			u.nome AS usuario_nome, c.nome AS cliente_nome, s.nome AS servico_nome
		FROM public.lanc_horas_trabalhadas pl
		LEFT JOIN public.usuario u ON u.id = pl.usuario_id AND u.empresa_id = pl.empresa_id
		LEFT JOIN public.cliente c ON c.id = pl.cliente_id AND c.empresa_id = pl.empresa_id
		LEFT JOIN public.servico s ON s.id = pl.servico_id AND s.empresa_id = pl.empresa_id
		WHERE pl.empresa_id = $1 AND pl.usuario_id = $2
		  AND pl.data_servico >= $3::date AND pl.data_servico < $4::date
		ORDER BY pl.data_servico DESC, pl.hora_lancamento DESC, pl.id DESC`,
		empresaID, u.ID, inicio.Format("2006-01-02"), fim.Format("2006-01-02"))
	if err != nil {
		jsonError(w, err.Error(), http.StatusInternalServerError)
		return
	}
	jsonSuccess(w, rowsToMap(rows))
}

func (h *PontoHandler) PontoAppPonto(w http.ResponseWriter, r *http.Request) {
	empresaID := middleware.GetEmpresaLogada(r)
	u, err := h.usuarioApp(r)
	if err != nil {
		jsonError(w, "Usuario nao encontrado", http.StatusNotFound)
		return
	}

	var body struct {
		ClienteID   int      `json:"cliente_id"`
		ServicoID   int      `json:"servico_id"`
		Latitude    *float64 `json:"latitude"`
		Longitude   *float64 `json:"longitude"`
		Foto        string   `json:"foto"`
		Observacoes string   `json:"observacoes"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		jsonError(w, "Ponto nao registrado: dados invalidos.", http.StatusBadRequest)
		return
	}

	if body.ClienteID <= 0 || body.ServicoID <= 0 {
		jsonError(w, "Ponto nao registrado: selecione o cliente e o servico.", http.StatusBadRequest)
		return
	}
	if body.Latitude == nil || body.Longitude == nil {
		jsonError(w, "Ponto nao registrado: ative o GPS e permita o acesso a localizacao.", http.StatusBadRequest)
		return
	}
	lat := *body.Latitude
	lng := *body.Longitude
	if lat < -90 || lat > 90 || lng < -180 || lng > 180 {
		jsonError(w, "Ponto nao registrado: localizacao invalida.", http.StatusBadRequest)
		return
	}

	fotoURL, fotoBytes, _, err := normalizarFotoBase64(body.Foto)
	if err != nil {
		jsonError(w, "Ponto nao registrado: foto invalida ("+err.Error()+").", http.StatusBadRequest)
		return
	}
	if len(fotoURL) > pontoAppFotoMax {
		jsonError(w, "Ponto nao registrado: foto muito grande (maximo 300 KB). Tire outra foto.", http.StatusBadRequest)
		return
	}

	var clienteExiste int
	if err := h.Pool.QueryRow(r.Context(),
		`SELECT 1 FROM public.cliente WHERE empresa_id = $1 AND id = $2`,
		empresaID, body.ClienteID).Scan(&clienteExiste); err != nil {
		jsonError(w, "Ponto nao registrado: cliente invalido.", http.StatusBadRequest)
		return
	}

	var valorHora float64
	if err := h.Pool.QueryRow(r.Context(),
		`SELECT COALESCE(valor_hora, 0)::float8 FROM public.servico WHERE empresa_id = $1 AND id = $2`,
		empresaID, body.ServicoID).Scan(&valorHora); err != nil {
		jsonError(w, "Ponto nao registrado: servico invalido.", http.StatusBadRequest)
		return
	}

	if strings.TrimSpace(u.FotoRosto) != "" {
		_, refBytes, _, err := normalizarFotoBase64(u.FotoRosto)
		if err == nil {
			confere, _, _, analisou := rostoConfere(refBytes, fotoBytes)
			if !confere {
				if !analisou {
					jsonError(w, "Ponto nao registrado: nao foi possivel analisar as fotos. Tire uma nova selfie e tente novamente.", http.StatusUnprocessableEntity)
				} else {
					jsonError(w, "Ponto nao registrado: a foto nao corresponde a foto do seu cadastro. Tire uma nova selfie com o rosto bem iluminado e de frente.", http.StatusUnprocessableEntity)
				}
				return
			}
		}
	}

	tx, err := h.Pool.Begin(r.Context())
	if err != nil {
		jsonError(w, "Ponto nao registrado: erro interno ("+err.Error()+").", http.StatusInternalServerError)
		return
	}
	defer tx.Rollback(r.Context())

	agora := time.Now()
	horaArredondada := arredondarHoraParaMinuto(agora)
	dataServico := time.Date(horaArredondada.Year(), horaArredondada.Month(), horaArredondada.Day(), 0, 0, 0, 0, time.Local)

	esperado, ultimo, err := h.buscarUltimoPonto(r.Context(), tx, empresaID, u.ID, dataServico)
	if err != nil {
		jsonError(w, "Ponto nao registrado: erro ao consultar marcacoes ("+err.Error()+").", http.StatusInternalServerError)
		return
	}
	if ultimo != nil && ultimo.Tipo == "E" && ultimo.Data.Before(dataServico) {
		dataServico = ultimo.Data
	}

	id, err := database.GerarID(r.Context(), tx, empresaID, "lanc_horas_trabalhadas")
	if err != nil {
		jsonError(w, "Ponto nao registrado: erro ao gerar ID ("+err.Error()+").", http.StatusInternalServerError)
		return
	}

	horaStr := horaArredondada.Format("15:04:00")
	if _, err := tx.Exec(r.Context(), `
		INSERT INTO public.lanc_horas_trabalhadas
			(id, empresa_id, usuario_id, cliente_id, servico_id, valor_hora,
			 data_servico, hora_lancamento, tipo_lancamento, observacoes,
			 latitude, longitude, foto, updated_at)
		VALUES ($1,$2,$3,$4,$5,$6,$7::date,$8::time,$9,$10,$11,$12,$13,NOW())`,
		id, empresaID, u.ID, body.ClienteID, body.ServicoID, valorHora,
		dataServico.Format("2006-01-02"), horaStr, esperado,
		nullStr(strings.TrimSpace(body.Observacoes)), lat, lng, fotoURL); err != nil {
		jsonError(w, "Ponto nao registrado: erro ao salvar marcacao ("+err.Error()+").", http.StatusInternalServerError)
		return
	}

	combo := pontoCombo{
		UsuarioID: u.ID,
		ClienteID: body.ClienteID,
		ServicoID: body.ServicoID,
		Ano:       dataServico.Year(),
		Mes:       int(dataServico.Month()),
	}
	if err := h.recalcularPontoCombo(r.Context(), tx, empresaID, combo); err != nil {
		jsonError(w, "Ponto nao registrado: erro ao recalcular horas ("+err.Error()+").", http.StatusInternalServerError)
		return
	}

	if err := tx.Commit(r.Context()); err != nil {
		jsonError(w, "Ponto nao registrado: erro ao confirmar marcacao ("+err.Error()+").", http.StatusInternalServerError)
		return
	}

	rotulo := "Entrada registrada"
	if esperado == "S" {
		rotulo = "Saida registrada"
	}

	jsonSuccess(w, map[string]interface{}{
		"mensagem":   rotulo,
		"id":         id,
		"tipo":       esperado,
		"data":       dataServico.Format("2006-01-02"),
		"hora":       horaArredondada.Format("15:04"),
		"cliente_id": body.ClienteID,
		"servico_id": body.ServicoID,
	})
}

func grayGrid(img image.Image) [72]float64 {
	b := img.Bounds()
	w, h := b.Dx(), b.Dy()
	var grid [72]float64
	if w <= 0 || h <= 0 {
		return grid
	}

	for gy := 0; gy < 8; gy++ {
		y0 := b.Min.Y + gy*h/8
		y1 := b.Min.Y + (gy+1)*h/8
		if y1 <= y0 {
			y1 = y0 + 1
		}
		for gx := 0; gx < 9; gx++ {
			x0 := b.Min.X + gx*w/9
			x1 := b.Min.X + (gx+1)*w/9
			if x1 <= x0 {
				x1 = x0 + 1
			}

			var soma float64
			var n int
			for y := y0; y < y1 && y < b.Max.Y; y++ {
				for x := x0; x < x1 && x < b.Max.X; x++ {
					r, g, bl, _ := img.At(x, y).RGBA()
					soma += 0.299*float64(r>>8) + 0.587*float64(g>>8) + 0.114*float64(bl>>8)
					n++
				}
			}
			if n > 0 {
				grid[gy*9+gx] = soma / float64(n)
			}
		}
	}
	return grid
}

func hashImagem(img image.Image) faceHash {
	grid := grayGrid(img)

	var soma float64
	for gy := 0; gy < 8; gy++ {
		for gx := 0; gx < 8; gx++ {
			soma += grid[gy*9+gx]
		}
	}
	media := soma / 64

	var a, d uint64
	for gy := 0; gy < 8; gy++ {
		for gx := 0; gx < 8; gx++ {
			bit := uint(gy*8 + gx)
			if grid[gy*9+gx] > media {
				a |= 1 << bit
			}
			if grid[gy*9+gx] > grid[gy*9+gx+1] {
				d |= 1 << bit
			}
		}
	}
	return faceHash{a: a, d: d}
}

func hamming(a, b uint64) int {
	x := a ^ b
	n := 0
	for x != 0 {
		n++
		x &= x - 1
	}
	return n
}

func rostoConfere(referencia, atual []byte) (bool, int, int, bool) {
	if strings.EqualFold(strings.TrimSpace(os.Getenv("PONTO_FACE_VALIDACAO")), "off") {
		return true, 0, 0, true
	}

	imgRef, _, errRef := image.Decode(bytes.NewReader(referencia))
	imgAtual, _, errAtual := image.Decode(bytes.NewReader(atual))
	if errRef != nil || errAtual != nil {
		return false, 0, 0, false
	}

	hr := hashImagem(imgRef)
	ha := hashImagem(imgAtual)
	distA := hamming(hr.a, ha.a)
	distD := hamming(hr.d, ha.d)

	limite := 24
	if v := strings.TrimSpace(os.Getenv("PONTO_FACE_THRESHOLD")); v != "" {
		if n, err := strconv.Atoi(v); err == nil && n >= 0 && n <= 64 {
			limite = n
		}
	}

	return distA <= limite || distD <= limite, distA, distD, true
}
