import { useCallback, useEffect, useState } from 'react';
import { atualizarPerfil, extrairErro, getPerfil, getServerConfig, getUploadsUrl, type Perfil } from '../api';
import { useAuth } from '../auth';
import { apenasDigitos, mascaraCelular, mascaraCpf } from '../format';
import { capturarFotoPerfil } from '../camera';
import { BottomNav } from '../components/BottomNav';
import { Modal } from '../components/Modal';
import { ServerConfigForm } from '../components/ServerConfigForm';
import {
  BuildingIcon,
  CameraIcon,
  CheckIcon,
  LogOutIcon,
  ServerIcon,
  UserIcon,
} from '../components/Icons';

export function Perfil() {
  const { usuario, empresa, logout } = useAuth();
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [celular, setCelular] = useState('');
  const [endereco, setEndereco] = useState('');
  const [fotoRosto, setFotoRosto] = useState('');
  const [fotoPerfil, setFotoPerfil] = useState('');
  const [senhaAtual, setSenhaAtual] = useState('');
  const [temFoto, setTemFoto] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [capturando, setCapturando] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [servidorAberto, setServidorAberto] = useState(false);
  const [servidor, setServidor] = useState(() => getServerConfig());

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const data = await getPerfil();
      setPerfil(data);
      setCelular(data.celular ? mascaraCelular(data.celular) : '');
      setEndereco(data.endereco ?? '');
      setTemFoto(!!data.tem_foto_rosto);
      setFotoRosto('');
      setFotoPerfil('');
      setSenhaAtual('');
    } catch (e) {
      setErro(extrairErro(e));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  const tirarFoto = async () => {
    setErro('');
    setCapturando(true);
    try {
      const captura = await capturarFotoPerfil();
      setFotoRosto(captura.fotoRosto);
      setFotoPerfil(captura.fotoPerfil);
      setSenhaAtual('');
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
    setSucesso('');
    const celularDigitos = apenasDigitos(celular);
    if (celularDigitos && (celularDigitos.length < 10 || celularDigitos.length > 11)) {
      setErro('Informe um celular válido.');
      return;
    }
    const trocandoFoto = !!fotoRosto || !!fotoPerfil;
    if (trocandoFoto && !senhaAtual.trim()) {
      setErro('Informe a senha atual para trocar a foto de perfil.');
      return;
    }
    setSalvando(true);
    try {
      const res = await atualizarPerfil({
        celular: celularDigitos,
        endereco: endereco.trim(),
        foto_rosto: fotoRosto || undefined,
        foto_perfil: fotoPerfil || undefined,
        senha: trocandoFoto ? senhaAtual.trim() : undefined,
      });
      setPerfil((atual) =>
        atual
          ? {
              ...atual,
              celular: res.celular,
              endereco: res.endereco,
              avatar: res.avatar ?? atual.avatar,
              tem_foto_rosto: res.tem_foto_rosto,
            }
          : atual
      );
      setTemFoto(res.tem_foto_rosto);
      setFotoRosto('');
      setFotoPerfil('');
      setSenhaAtual('');
      setSucesso(res.mensagem || 'Dados atualizados com sucesso.');
    } catch (e) {
      setErro(extrairErro(e));
    } finally {
      setSalvando(false);
    }
  };

  const nome = perfil?.nome || usuario?.nome || 'Usuário';
  const email = perfil?.email || usuario?.email || '';
  const nomeEmpresa = empresa?.fantasia || empresa?.razao_social || 'Empresa';
  const iniciais = nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase())
    .join('');
  const temNovaFoto = !!fotoRosto || !!fotoPerfil;
  const avatarUrl = fotoPerfil || getUploadsUrl(perfil?.avatar);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-brand">
          <span className="brand-mark small">
            <UserIcon size={24} />
          </span>
          <div>
            <h1>Perfil</h1>
            <p>Seus dados e configurações</p>
          </div>
        </div>
      </header>

      <main className="page">
        <section className="account-card">
          <div className="avatar">
            {avatarUrl ? <img src={avatarUrl} alt={nome} /> : <span>{iniciais || 'PE'}</span>}
          </div>
          <div>
            <strong>{nome}</strong>
            <span>{email}</span>
            <small>{nomeEmpresa}</small>
          </div>
        </section>

        {erro && (
          <div className="feedback error">
            {erro}
            <button type="button" onClick={() => void carregar()}>
              Recarregar
            </button>
          </div>
        )}

        {sucesso && (
          <div className="feedback ok">
            <CheckIcon size={16} /> <span>{sucesso}</span>
          </div>
        )}

        {carregando ? (
          <div className="loading-state">
            <div className="spinner" />
            Carregando perfil...
          </div>
        ) : (
          <>
            <section className="settings-card">
              <div className="section-heading">
                <span className="section-icon">
                  <UserIcon size={20} />
                </span>
                <div>
                  <h3>Dados pessoais</h3>
                  <p>CPF e e-mail não podem ser alterados no app.</p>
                </div>
              </div>

              <label className="field">
                <span>CPF</span>
                <input className="input" value={perfil?.cpf ? mascaraCpf(perfil.cpf) : ''} disabled />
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
                <span>Endereço</span>
                <input
                  className="input"
                  placeholder="Rua, número, bairro, cidade"
                  value={endereco}
                  onChange={(event) => setEndereco(event.target.value)}
                />
              </label>
            </section>

            <section className="settings-card">
              <div className="section-heading">
                <span className="section-icon">
                  <CameraIcon size={20} />
                </span>
                <div>
                  <h3>Foto de perfil</h3>
                  <p>Também usada na conferência do ponto.</p>
                </div>
              </div>

              <div className="photo-capture">
                {fotoPerfil ? (
                  <img src={fotoPerfil} alt="Nova foto do rosto" className="photo-preview" />
                ) : (
                  <div className="photo-placeholder">
                    <CameraIcon size={30} />
                    <span>{temFoto ? 'Foto já cadastrada' : 'Nenhuma foto cadastrada'}</span>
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

              {temNovaFoto && (
                <label className="field">
                  <span>Senha atual</span>
                  <input
                    className="input"
                    type="password"
                    placeholder="Confirme sua senha para trocar a foto"
                    value={senhaAtual}
                    onChange={(event) => setSenhaAtual(event.target.value)}
                  />
                </label>
              )}
            </section>

            <button
              type="button"
              className="btn btn-primary btn-block btn-lg"
              onClick={() => void salvar()}
              disabled={salvando}
            >
              <CheckIcon size={19} />
              {salvando ? 'Salvando...' : 'Salvar alterações'}
            </button>
          </>
        )}

        <section className="settings-card">
          <div className="section-heading">
            <span className="section-icon">
              <BuildingIcon size={20} />
            </span>
            <div>
              <h3>Empresa</h3>
              <p>{nomeEmpresa}</p>
            </div>
          </div>
        </section>

        <section className="settings-card">
          <div className="section-heading">
            <span className="section-icon">
              <ServerIcon size={20} />
            </span>
            <div>
              <h3>Servidor</h3>
              <p>
                {servidor.host}:{servidor.port}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-block"
            onClick={() => setServidorAberto(true)}
          >
            <ServerIcon size={18} />
            Configurar servidor
          </button>
        </section>

        <button type="button" className="btn btn-danger btn-block" onClick={logout}>
          <LogOutIcon size={18} />
          Sair da conta
        </button>
      </main>

      <BottomNav />

      {servidorAberto && (
        <Modal
          title="Configurações do servidor"
          subtitle="O app tenta os endereços na ordem informada."
          onClose={() => setServidorAberto(false)}
        >
          <ServerConfigForm
            onSaved={() => {
              setServidor(getServerConfig());
              setServidorAberto(false);
            }}
          />
        </Modal>
      )}
    </div>
  );
}
