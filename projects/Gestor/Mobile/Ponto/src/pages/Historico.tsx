import { useCallback, useEffect, useMemo, useState } from 'react';
import { extrairErro, listarLancamentos, type PontoLancamento } from '../api';
import { calcularHoras, formatDate, formatHora, horasTexto, MESES } from '../format';
import { BottomNav } from '../components/BottomNav';
import {
  CalendarIcon,
  ClockIcon,
  HistoryIcon,
  LocationIcon,
  RefreshIcon,
} from '../components/Icons';

export function Historico() {
  const hoje = new Date();
  const [ano, setAno] = useState(hoje.getFullYear());
  const [mes, setMes] = useState(hoje.getMonth() + 1);
  const [lancamentos, setLancamentos] = useState<PontoLancamento[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const lista = await listarLancamentos(ano, mes);
      setLancamentos(Array.isArray(lista) ? lista : []);
    } catch (e) {
      setErro(extrairErro(e));
    } finally {
      setCarregando(false);
    }
  }, [ano, mes]);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  const totalHoras = useMemo(() => calcularHoras(lancamentos), [lancamentos]);

  const dias = useMemo(() => {
    const mapa = new Map<string, PontoLancamento[]>();
    for (const lancamento of lancamentos) {
      const dia = lancamento.data_servico.slice(0, 10);
      const atual = mapa.get(dia) ?? [];
      atual.push(lancamento);
      mapa.set(dia, atual);
    }
    return Array.from(mapa.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [lancamentos]);

  const anos = useMemo(() => {
    const atual = new Date().getFullYear();
    return [atual, atual - 1, atual - 2];
  }, []);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-brand">
          <span className="brand-mark small">
            <HistoryIcon size={24} />
          </span>
          <div>
            <h1>Histórico</h1>
            <p>Suas marcações de ponto</p>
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
        <section className="settings-card">
          <div className="section-heading">
            <span className="section-icon">
              <CalendarIcon size={20} />
            </span>
            <div>
              <h3>Período</h3>
              <p>Escolha o mês para consultar as marcações.</p>
            </div>
          </div>

          <div className="form-grid">
            <label className="field">
              <span>Mês</span>
              <select
                className="input"
                value={mes}
                onChange={(event) => setMes(Number(event.target.value))}
              >
                {MESES.map((nome, indice) => (
                  <option key={nome} value={indice + 1}>
                    {nome}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Ano</span>
              <select
                className="input"
                value={ano}
                onChange={(event) => setAno(Number(event.target.value))}
              >
                {anos.map((valor) => (
                  <option key={valor} value={valor}>
                    {valor}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        {erro && (
          <div className="feedback error">
            {erro}
            <button type="button" onClick={() => void carregar()}>
              Tentar novamente
            </button>
          </div>
        )}

        <section className="summary-grid ponto-summary">
          <div className="summary-card">
            <span className="summary-icon gold">
              <ClockIcon size={18} />
            </span>
            <small>Horas no mês</small>
            <strong className="accent">{horasTexto(totalHoras)}</strong>
          </div>
          <div className="summary-card">
            <span className="summary-icon green">
              <CalendarIcon size={18} />
            </span>
            <small>Dias com registro</small>
            <strong className="green">{dias.length}</strong>
          </div>
        </section>

        {carregando ? (
          <div className="loading-state">
            <div className="spinner" />
            Carregando marcações...
          </div>
        ) : dias.length === 0 ? (
          <div className="empty-state">
            <HistoryIcon size={34} />
            <span>Nenhuma marcação encontrada neste mês.</span>
          </div>
        ) : (
          dias.map(([dia, itens]) => {
            const horasDia = calcularHoras(itens);
            return (
              <section className="settings-card" key={dia}>
                <div className="day-head">
                  <strong>{formatDate(dia)}</strong>
                  <span>{horasTexto(horasDia)}</span>
                </div>
                <div className="history-list">
                  {[...itens]
                    .sort((a, b) => a.hora_lancamento.localeCompare(b.hora_lancamento))
                    .map((lancamento) => (
                      <div className="history-row" key={lancamento.id}>
                        <div>
                          <strong>
                            {lancamento.tipo_lancamento === 'E' ? 'Entrada' : 'Saída'} ·{' '}
                            {formatHora(lancamento.hora_lancamento)}
                          </strong>
                          <span>
                            {lancamento.cliente_nome || 'Cliente'} ·{' '}
                            {lancamento.servico_nome || 'Serviço'}
                          </span>
                          {lancamento.latitude != null && lancamento.longitude != null && (
                            <a
                              className="geo-link"
                              href={`https://www.google.com/maps?q=${lancamento.latitude},${lancamento.longitude}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <LocationIcon size={12} /> Ver local
                            </a>
                          )}
                        </div>
                        <div className="history-side">
                          <span
                            className={`type-badge ${
                              lancamento.tipo_lancamento === 'E' ? 'entrada' : 'saida'
                            }`}
                          >
                            {lancamento.tipo_lancamento}
                          </span>
                          {lancamento.tem_foto && <small>com foto</small>}
                        </div>
                      </div>
                    ))}
                </div>
              </section>
            );
          })
        )}
      </main>

      <BottomNav />
    </div>
  );
}
