import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { cadastroApi, extrairErro } from '../api';
import { getUltimoCnpj, salvarUltimoCnpj, useAuth } from '../auth';
import { apenasDigitos, mascaraCelular, mascaraCpf, mascaraCpfCnpj } from '../format';
import { capturarFotoPerfil } from '../camera';
import {
  ArrowLeftIcon,
  CameraIcon,
  CheckIcon,
  ClockIcon,
  ShieldIcon,
} from '../components/Icons';

export function Cadastro() {
  const navigate = useNavigate();
  const { autenticado, aplicarSessao } = useAuth();

  const [empresa, setEmpresa] = useState(() => getUltimoCnpj());
  const [cpf, setCpf] = useState('');
  const [nome, setNome] = useState('');
  const [celular, setCelular] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [endereco, setEndereco] = useState('');
  const [fotoRosto, setFotoRosto] = useState('');
  const [fotoPerfil, setFotoPerfil] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);
  const [capturando, setCapturando] = useState(false);

  if (autenticado) return <Navigate to="/ponto" replace />;

  const tirarFoto = async () => {
    setErro('');
    setCapturando(true);
    try {
      const captura = await capturarFotoPerfil();
      setFotoRosto(captura.fotoRosto);
      setFotoPerfil(captura.fotoPerfil);
    } catch (e) {
      if (String((e as Error)?.message) !== 'CAPTURA_CANCELADA') {
        setErro(extrairErro(e));
      }
    } finally {
      setCapturando(false);
    }
  };

  const salvar = async () => {
    setErro('');

    if (!empresa.trim()) return setErro('Informe o CNPJ da empresa.');
    if (apenasDigitos(cpf).length !== 11) return setErro('Informe um CPF com 11 dígitos.');
    if (nome.trim().length < 2) return setErro('Informe seu nome completo.');
    if (apenasDigitos(celular).length < 10) return setErro('Informe um celular válido.');
    if (!email.trim() || !email.includes('@')) return setErro('Informe um e-mail válido.');
    if (senha.length < 4) return setErro('A senha deve ter pelo menos 4 caracteres.');
    if (senha !== confirmar) return setErro('As senhas não conferem.');
    if (!endereco.trim()) return setErro('Informe seu endereço.');
    if (!fotoRosto) return setErro('Tire a foto do seu rosto para o cadastro.');

    setLoading(true);
    try {
      const data = await cadastroApi({
        empresa,
        cpf: apenasDigitos(cpf),
        nome: nome.trim(),
        celular: apenasDigitos(celular),
        email: email.trim(),
        senha,
        endereco: endereco.trim(),
        foto_rosto: fotoRosto,
        foto_perfil: fotoPerfil,
      });
      salvarUltimoCnpj(empresa);
      aplicarSessao(data);
      navigate('/ponto', { replace: true });
    } catch (e) {
      setErro(extrairErro(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-brand">
          <button
            type="button"
            className="icon-button"
            onClick={() => navigate('/login')}
            aria-label="Voltar"
          >
            <ArrowLeftIcon size={20} />
          </button>
          <div>
            <h1>Primeiro acesso</h1>
            <p>Crie seu cadastro para bater o ponto</p>
          </div>
        </div>
        <span className="brand-mark small">
          <ClockIcon size={22} />
        </span>
      </header>

      <main className="page">
        <section className="settings-card">
          <div className="section-heading">
            <span className="section-icon">
              <ShieldIcon size={20} />
            </span>
            <div>
              <h3>Dados da empresa</h3>
              <p>O CNPJ identifica a empresa onde você trabalha.</p>
            </div>
          </div>
          <label className="field">
            <span>CNPJ da empresa</span>
            <input
              className="input"
              placeholder="CNPJ da empresa"
              value={empresa}
              onChange={(event) => setEmpresa(mascaraCpfCnpj(event.target.value))}
              autoCapitalize="none"
              autoCorrect="off"
            />
          </label>
        </section>

        <section className="settings-card">
          <div className="section-heading">
            <span className="section-icon">
              <ClockIcon size={20} />
            </span>
            <div>
              <h3>Seus dados</h3>
              <p>O e-mail será usado como login no app.</p>
            </div>
          </div>

          <label className="field">
            <span>CPF</span>
            <input
              className="input"
              inputMode="numeric"
              placeholder="000.000.000-00"
              value={cpf}
              onChange={(event) => setCpf(mascaraCpf(event.target.value))}
            />
          </label>

          <label className="field">
            <span>Nome completo</span>
            <input
              className="input"
              placeholder="Seu nome"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
            />
          </label>

          <label className="field">
            <span>Celular</span>
            <input
              className="input"
              inputMode="tel"
              placeholder="(00) 00000-0000"
              value={celular}
              onChange={(event) => setCelular(mascaraCelular(event.target.value))}
            />
          </label>

          <label className="field">
            <span>E-mail (login)</span>
            <input
              className="input"
              inputMode="email"
              placeholder="voce@empresa.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoCapitalize="none"
              autoCorrect="off"
            />
          </label>

          <label className="field">
            <span>Endereço</span>
            <input
              className="input"
              placeholder="Rua, número, bairro, cidade"
              value={endereco}
              onChange={(event) => setEndereco(event.target.value)}
            />
          </label>

          <div className="form-grid">
            <label className="field">
              <span>Senha</span>
              <input
                className="input"
                type="password"
                placeholder="Mínimo 4 caracteres"
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
              />
            </label>
            <label className="field">
              <span>Confirmar senha</span>
              <input
                className="input"
                type="password"
                placeholder="Repita a senha"
                value={confirmar}
                onChange={(event) => setConfirmar(event.target.value)}
              />
            </label>
          </div>
        </section>

        <section className="settings-card">
          <div className="section-heading">
            <span className="section-icon">
              <CameraIcon size={20} />
            </span>
            <div>
              <h3>Foto do rosto</h3>
              <p>Usada para confirmar sua identidade ao bater o ponto.</p>
            </div>
          </div>

          <div className="photo-capture">
            {fotoPerfil ? (
              <img src={fotoPerfil} alt="Foto do rosto" className="photo-preview" />
            ) : (
              <div className="photo-placeholder">
                <CameraIcon size={30} />
                <span>Nenhuma foto capturada</span>
              </div>
            )}
            <button
              type="button"
              className="btn btn-ghost btn-block"
              onClick={() => void tirarFoto()}
              disabled={capturando}
            >
              <CameraIcon size={18} />
                  {capturando ? 'Abrindo câmera...' : fotoPerfil ? 'Tirar outra foto' : 'Tirar foto'}
            </button>
          </div>
        </section>

        {erro && <p className="form-error">{erro}</p>}

        <button
          type="button"
          className="btn btn-primary btn-block btn-lg"
          onClick={() => void salvar()}
          disabled={loading}
        >
          <CheckIcon size={19} />
          {loading ? 'Salvando...' : 'Criar cadastro e entrar'}
        </button>

        <p className="form-hint">
          Já tem cadastro? <button type="button" className="link-button" onClick={() => navigate('/login')}>Entrar</button>
        </p>
      </main>
    </div>
  );
}
