import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  extrairErro,
  getStatus,
  listarClientes,
  listarLancamentos,
  listarServicos,
  registrarPonto,
  type Cliente,
  type PontoLancamento,
  type PontoStatus,
  type Servico,
} from '../api';
import { useAuth } from '../auth';
import { calcularHoras, formatDate, formatHora, hojeISO, horasTexto } from '../format';
import { capturarFoto, obterLocalizacao, type Localizacao } from '../camera';
import { BottomNav } from '../components/BottomNav';
import {
  BuildingIcon,
  CalendarIcon,
  CameraIcon,
  CheckIcon,
  ClockIcon,
  LocationIcon,
  RefreshIcon,
} from '../components/Icons';

function lerNumero(chave: string): number {
  try {
    return Number(localStorage.getItem(chave)) || 0;
  } catch {
    return 0;
  }
}

export function Ponto() {
  const { usuario, empresa } = useAuth();

  const [status, setStatus] = useState<PontoStatus | null>(null);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [clienteId, setClienteId] = useState(() => lerNumero('ponto.cliente'));
  const [servicoId, setServicoId] = useState(() => lerNumero('ponto.servico'));
  const [foto, setFoto] = useState('');
  const [local, setLocal] = useState<Localizacao | null>(null);
  const [observacoes, setObservacoes] = useState('');
  const [lancamentos, setLancamentos] = useState<PontoLancamento[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [capturando, setCapturando] = useState(false);
  const [localizando, setLocalizando] = useState(false);
  const [agora, setAgora] = useState(() => new Date());

  const carregar = useCallback(async () => {
    setErro('');
    try {
      const hoje = new Date();
      const [novoStatus, listaClientes, listaServicos, listaHoje] = await Promise.all([
        getStatus(),
        listarClientes(),
        listarServicos(),
        listarLancamentos(hoje.getFullYear(), hoje.getMonth() + 1),
      ]);
      setStatus(novoStatus);
      setClientes(Array.isArray(listaClientes) ? listaClientes : []);
      setServicos(Array.isArray(listaServicos) ? listaServicos : []);
      setLancamentos(Array.isArray(listaHoje) ? listaHoje : []);
    } catch (e) {
      setErro(extrairErro(e));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  useEffect(() => {
    const timer = window.setInterval(() => setAgora(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (clientes.length > 0 && !clientes.some((c) => c.id === clienteId)) {
      setClienteId(clientes[0].id);
    }
  }, [clientes, clienteId]);

  useEffect(() => {
    if (servicos.length > 0 && !servicos.some((s) => s.id === servicoId)) {
      setServicoId(servicos[0].id);
    }
  }, [servicos, servicoId]);

  useEffect(() => {
    try {
      if (clienteId > 0) localStorage.setItem('ponto.cliente', String(clienteId));
      if (servicoId > 0) localStorage.setItem('ponto.servico', String(servicoId));
    } catch {
      /* ignora */
    }
  }, [clienteId, servicoId]);

  const proxima = status?.tipo === 'S' ? 'Saída' : 'Entrada';
  const hoje = useMemo(() => lancamentos.filter((l) => l.data_servico.slice(0, 10) === hojeISO()), [lancamentos]);
  const horasHoje = useMemo(() => calcularHoras(hoje), [hoje]);
  const ultimo = status?.ultimo ?? null;

  const tirarFoto = async () => {
    setErro('');
    setCapturando(true);
    try {
      setFoto(await capturarFoto());
    } catch (e) {
      if (String((e as Error)?.message) !== 'CAPTURA_CANCELADA') {
        setErro(extrairErro(e));
      }
    } finally {
      setCapturando(false);
    }
  };

  const atualizarLocal = async (): Promise<Localizacao | null> => {
    setErro('');
    setLocalizando(true);
    try {
      const posicao = await obterLocalizacao();
      setLocal(posicao);
      return posicao;
    } catch (e) {
      setErro('Não foi possível obter a localização. Ative o GPS e permita o acesso. ' + extrairErro(e));
      return null;
    } finally {
      setLocalizando(false);
    }
  };

  const baterPonto = async () => {
    setErro('');
    setSucesso('');

    if (!clienteId || !servicoId) {
      setErro('Selecione o cliente e o serviço antes de bater o ponto.');
      return;
    }
    if (!foto) {
      setErro('Tire a foto do seu rosto para registrar o ponto.');
      return;
    }

    let posicao = local;
    if (!posicao) {
      posicao = await atualizarLocal();
    }
    if (!posicao) return;

    setSalvando(true);
    try {
      const res = await registrarPonto({
        cliente_id: clienteId,
        servico_id: servicoId,
        latitude: posicao.lat,
        longitude: posicao.lng,
        foto,
        observacoes: observacoes.trim() || undefined,
      });
      setSucesso(`${res.mensagem} às ${res.hora}`);
      setFoto('');
      setObservacoes('');
      setAgora(new Date());
      await carregar();
    } catch (e) {
      setErro(extrairErro(e));
    } finally {
      setSalvando(false);
    }
  };

  const nomeEmpresa = empresa?.fantasia || empresa?.razao_social || 'Minha empresa';
  const primeiroNome = usuario?.nome?.split(' ')[0] || 'usuário';
  const dataLabel = agora.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
  });
  const horaLabel = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-brand">
          <span className="brand-mark small">
            <ClockIcon size={24} />
          </span>
          <div>
            <h1>Ponto</h1>
            <p>{nomeEmpresa}</p>
          </div>
        </div>
        <button
          type="button"
          className="icon-button"
          onClick={() => void carregar()}
          aria-label="Atualizar"
        >
          <RefreshIcon size={20} className={carregando ? 'spin' : undefined} />
        </button>
      </header>

      <main className="page">
        <div className="greeting">
          <p>Olá, {primeiroNome}</p>
          <span className="greeting-clock">
            <CalendarIcon size={14} /> {dataLabel} · {horaLabel}
          </span>
        </div>

        {erro && (
          <div className="feedback error">
            {erro}
            <button type="button" onClick={() => void carregar()}>
              Tentar novamente
            </button>
          </div>
        )}

        {sucesso && (
          <div className="feedback ok">
            <CheckIcon size={16} /> <span>{sucesso}</span>
          </div>
        )}

        <section className={`ponto-hero ${proxima === 'Saída' ? 'saida' : 'entrada'}`}>
          <div className="ponto-hero-label">
            <span className="ponto-hero-icon">
              <ClockIcon size={22} />
            </span>
            <div>
              <small>Próxima marcação</small>
              <strong>{proxima}</strong>
            </div>
          </div>
          {ultimo ? (
            <p className="ponto-hero-last">
              Última: {ultimo.tipo === 'E' ? 'Entrada' : 'Saída'} em {formatDate(ultimo.data)} às {ultimo.hora}
            </p>
          ) : (
            <p className="ponto-hero-last">Nenhuma marcação registrada ainda.</p>
          )}
          {status?.diaEmAberto && (
            <div className="ponto-alert">
              <CalendarIcon size={15} />
              <span>
                Há uma entrada em aberto em {formatDate(status.dataEmAberto)}.
                {status.horaSugeridaFechamento
                  ? ` A saída sugerida é ${status.horaSugeridaFechamento}.`
                  : ''}
              </span>
            </div>
          )}
        </section>

        <section className="summary-grid ponto-summary">
          <div className="summary-card">
            <span className="summary-icon gold">
              <ClockIcon size={18} />
            </span>
            <small>Horas hoje</small>
            <strong className="accent">{horasTexto(horasHoje)}</strong>
          </div>
          <div className="summary-card">
            <span className="summary-icon green">
              <CheckIcon size={18} />
            </span>
            <small>Marcações hoje</small>
            <strong className="green">{hoje.length}</strong>
          </div>
        </section>

        <section className="settings-card">
          <div className="section-heading">
            <span className="section-icon">
              <BuildingIcon size={20} />
            </span>
            <div>
              <h3>Cliente e serviço</h3>
              <p>Selecione onde você está trabalhando agora.</p>
            </div>
          </div>

          <label className="field">
            <span>Cliente</span>
            <select
              className="input"
              value={clienteId || ''}
              onChange={(event) => setClienteId(Number(event.target.value))}
            >
              <option value="" disabled>
                {clientes.length ? 'Selecione o cliente' : 'Nenhum cliente cadastrado'}
              </option>
              {clientes.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nome}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Serviço</span>
            <select
              className="input"
              value={servicoId || ''}
              onChange={(event) => setServicoId(Number(event.target.value))}
            >
              <option value="" disabled>
                {servicos.length ? 'Selecione o serviço' : 'Nenhum serviço cadastrado'}
              </option>
              {servicos.map((servico) => (
                <option key={servico.id} value={servico.id}>
                  {servico.nome}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Observações (opcional)</span>
            <textarea
              className="input textarea"
              rows={2}
              placeholder="Ex.: início no cliente X"
              value={observacoes}
              onChange={(event) => setObservacoes(event.target.value)}
            />
          </label>
        </section>

        <section className="settings-card">
          <div className="section-heading">
            <span className="section-icon">
              <CameraIcon size={20} />
            </span>
            <div>
              <h3>Foto do rosto</h3>
              <p>A foto será comparada com a do seu cadastro.</p>
            </div>
          </div>

          <div className="photo-capture">
            {foto ? (
              <img src={foto} alt="Foto da marcação" className="photo-preview" />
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
              {capturando ? 'Abrindo câmera...' : foto ? 'Tirar outra foto' : 'Tirar foto'}
            </button>
          </div>
        </section>

        <section className="settings-card">
          <div className="section-heading">
            <span className="section-icon">
              <LocationIcon size={20} />
            </span>
            <div>
              <h3>Localização</h3>
              <p>O GPS é obrigatório para registrar o ponto.</p>
            </div>
          </div>

          {local ? (
            <div className="geo-card">
              <div>
                <strong>
                  {local.lat.toFixed(5)}, {local.lng.toFixed(5)}
                </strong>
                <span>Precisão de aproximadamente {Math.round(local.accuracy)} m</span>
              </div>
              <a
                href={`https://www.google.com/maps?q=${local.lat},${local.lng}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
              >
                Ver no mapa
              </a>
            </div>
          ) : (
            <p className="geo-hint">Nenhuma localização capturada ainda.</p>
          )}

          <button
            type="button"
            className="btn btn-ghost btn-block"
            onClick={() => void atualizarLocal()}
            disabled={localizando}
          >
            <LocationIcon size={18} />
            {localizando ? 'Obtendo localização...' : 'Atualizar localização'}
          </button>
        </section>

        <button
          type="button"
          className={`btn btn-block btn-lg ${proxima === 'Saída' ? 'btn-danger' : 'btn-primary'}`}
          onClick={() => void baterPonto()}
          disabled={salvando || carregando}
        >
          <ClockIcon size={20} />
          {salvando ? 'Registrando...' : `Registrar ${proxima}`}
        </button>

        {hoje.length > 0 && (
          <section className="settings-card">
            <div className="section-heading">
              <span className="section-icon">
                <CalendarIcon size={20} />
              </span>
              <div>
                <h3>Marcações de hoje</h3>
                <p>{horasTexto(horasHoje)} trabalhadas</p>
              </div>
            </div>
            <div className="history-list">
              {hoje.map((lancamento) => (
                <div className="history-row" key={lancamento.id}>
                  <div>
                    <strong>
                      {lancamento.tipo_lancamento === 'E' ? 'Entrada' : 'Saída'} ·{' '}
                      {formatHora(lancamento.hora_lancamento)}
                    </strong>
                    <span>
                      {lancamento.cliente_nome || 'Cliente'} · {lancamento.servico_nome || 'Serviço'}
                    </span>
                  </div>
                  <div className="history-side">
                    <span className={`type-badge ${lancamento.tipo_lancamento === 'E' ? 'entrada' : 'saida'}`}>
                      {lancamento.tipo_lancamento}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
