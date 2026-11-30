import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeftRight, Delete } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import {
  avaliarExpressao,
  CATEGORIAS_CONVERSAO,
  converterValor,
  diaDaSemana,
  diferencaDatas,
  diferencaHoras,
  formatarDataBR,
  formatarHora,
  formatarNumero,
  mascaraData,
  mascaraHora,
  parseDataBR,
  parseHora,
  parseNumero,
  somarData,
  somarHora,
  type Operacao,
  type UnidadeData,
  type UnidadeHora,
} from '@/lib/calculadora';
import {
  enviarParaCampo,
  focarCampoAlvo,
  getCampoAlvo,
  iniciarRastreamentoCampoAlvo,
  rotuloCampo,
  type ValorCalculado,
} from '@/lib/envioCalculadora';

interface CalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ABAS = [
  { id: 'padrao', label: 'Padrão' },
  { id: 'datas', label: 'Datas' },
  { id: 'horas', label: 'Horas' },
  { id: 'conversoes', label: 'Conversões' },
] as const;

type AbaId = (typeof ABAS)[number]['id'];
type VarianteTecla = 'normal' | 'operador' | 'acao';

const MODOS = [
  { id: 'diferenca', label: 'Diferença' },
  { id: 'soma', label: 'Somar / Subtrair' },
] as const;

function Tecla({
  children,
  onClick,
  variante = 'normal',
}: {
  children: React.ReactNode;
  onClick: () => void;
  variante?: VarianteTecla;
}) {
  const variantes: Record<VarianteTecla, string> = {
    normal: 'bg-bg-muted text-text-primary hover:bg-border-subtle',
    operador: 'bg-accent-light text-accent-primary hover:bg-accent-light/70',
    acao: 'bg-accent-red/10 text-accent-red hover:bg-accent-red/20',
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={`py-3 rounded-lg font-medium transition-colors select-none ${variantes[variante]}`}
    >
      {children}
    </button>
  );
}

function Estatistica({ titulo, valor }: { titulo: string; valor: string }) {
  return (
    <div className="bg-bg-muted rounded-lg p-3 text-center">
      <div className="text-xs text-text-muted">{titulo}</div>
      <div className="text-lg font-semibold text-text-primary break-words">{valor}</div>
    </div>
  );
}

function SeletorSegmentado<T extends string>({
  valor,
  opcoes,
  onChange,
}: {
  valor: T;
  opcoes: readonly { id: T; label: string }[];
  onChange: (valor: T) => void;
}) {
  return (
    <div className="flex gap-1 p-1 bg-bg-muted rounded-lg mb-4">
      {opcoes.map((opcao) => (
        <button
          key={opcao.id}
          type="button"
          onClick={() => onChange(opcao.id)}
          className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-colors ${
            valor === opcao.id
              ? 'bg-bg-card text-accent-primary shadow-sm'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          {opcao.label}
        </button>
      ))}
    </div>
  );
}

export function CalculatorModal({ isOpen, onClose }: CalculatorModalProps) {
  const [aba, setAba] = useState<AbaId>('padrao');

  const [expressao, setExpressao] = useState('');
  const [resultado, setResultado] = useState<string | null>(null);
  const [resultadoNum, setResultadoNum] = useState<number | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [resetProximo, setResetProximo] = useState(false);

  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');
  const [horaInicio, setHoraInicio] = useState('');
  const [horaFim, setHoraFim] = useState('');

  const [modoDatas, setModoDatas] = useState<'diferenca' | 'soma'>('diferenca');
  const [dataBase, setDataBase] = useState('');
  const [qtdData, setQtdData] = useState('');
  const [unidadeData, setUnidadeData] = useState<UnidadeData>('dias');
  const [opData, setOpData] = useState<Operacao>('somar');

  const [modoHoras, setModoHoras] = useState<'diferenca' | 'soma'>('diferenca');
  const [horaBase, setHoraBase] = useState('');
  const [qtdHora, setQtdHora] = useState('');
  const [unidadeHora, setUnidadeHora] = useState<UnidadeHora>('horas');
  const [opHora, setOpHora] = useState<Operacao>('somar');

  const [categoriaId, setCategoriaId] = useState(CATEGORIAS_CONVERSAO[0].id);
  const [origemId, setOrigemId] = useState(CATEGORIAS_CONVERSAO[0].unidades[0].id);
  const [destinoId, setDestinoId] = useState(CATEGORIAS_CONVERSAO[0].unidades[1].id);
  const [valorConversao, setValorConversao] = useState('');

  const [erroEnvio, setErroEnvio] = useState<string | null>(null);

  const categoria =
    CATEGORIAS_CONVERSAO.find((c) => c.id === categoriaId) ?? CATEGORIAS_CONVERSAO[0];

  useEffect(() => iniciarRastreamentoCampoAlvo(), []);

  useEffect(() => {
    setErroEnvio(null);
  }, [isOpen, aba, modoDatas, modoHoras]);

  useEffect(() => {
    const selecionada = CATEGORIAS_CONVERSAO.find((c) => c.id === categoriaId);
    if (!selecionada) return;
    setOrigemId(selecionada.unidades[0].id);
    setDestinoId(selecionada.unidades[1]?.id ?? selecionada.unidades[0].id);
  }, [categoriaId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const limpar = () => {
    setExpressao('');
    setResultado(null);
    setResultadoNum(null);
    setErro(null);
    setResetProximo(false);
  };

  const apagar = () => {
    setExpressao((p) => p.slice(0, -1));
    setResultado(null);
    setResultadoNum(null);
    setErro(null);
  };

  const inserir = (token: string) => {
    const ehOperador = ['+', '-', '×', '÷', '(', ')'].includes(token);
    setErro(null);
    if (resetProximo) {
      setExpressao(ehOperador && token !== '(' ? `${resultadoNum ?? 0}${token}` : token);
      setResetProximo(false);
      setResultado(null);
      setResultadoNum(null);
      return;
    }
    setExpressao((p) => p + token);
    setResultado(null);
  };

  const alternarSinal = () => {
    setErro(null);
    if (resetProximo) {
      const numero = -(resultadoNum ?? 0);
      setExpressao(String(numero));
      setResultado(null);
      setResultadoNum(null);
      setResetProximo(false);
      return;
    }
    setExpressao((p) => (p.startsWith('-') ? p.slice(1) : `-${p}`));
    setResultado(null);
  };

  const calcular = () => {
    if (!expressao.trim()) return;
    try {
      const valor = avaliarExpressao(expressao);
      setResultado(formatarNumero(valor));
      setResultadoNum(valor);
      setErro(null);
      setResetProximo(true);
    } catch (e) {
      setResultado(null);
      setResultadoNum(null);
      setErro(e instanceof Error ? e.message : 'Expressão inválida');
      setResetProximo(false);
    }
  };

  const inicioData = parseDataBR(dataInicio);
  const fimData = parseDataBR(dataFim);
  const resDatas = inicioData && fimData ? diferencaDatas(inicioData, fimData) : null;

  const dataBaseParsed = parseDataBR(dataBase);
  const qtdDataNum = qtdData ? Number(qtdData) : null;
  const resDataSoma =
    dataBaseParsed && qtdDataNum !== null
      ? somarData(dataBaseParsed, qtdDataNum, unidadeData, opData)
      : null;

  const inicioHora = parseHora(horaInicio);
  const fimHora = parseHora(horaFim);
  const resHoras =
    inicioHora !== null && fimHora !== null ? diferencaHoras(inicioHora, fimHora) : null;

  const horaBaseSeg = parseHora(horaBase);
  const qtdHoraNum = qtdHora ? Number(qtdHora) : null;
  const totalHoraSoma =
    horaBaseSeg !== null && qtdHoraNum !== null
      ? somarHora(horaBaseSeg, qtdHoraNum, unidadeHora, opHora)
      : null;
  const deslocamentoDias = totalHoraSoma !== null ? Math.floor(totalHoraSoma / 86400) : 0;

  const valorNum = parseNumero(valorConversao);
  const convertido =
    valorNum !== null ? converterValor(categoriaId, origemId, destinoId, valorNum) : null;
  const unidadeDestino = categoria.unidades.find((u) => u.id === destinoId);

  const trocarUnidades = () => {
    setOrigemId(destinoId);
    setDestinoId(origemId);
  };

  const valorEnviar: ValorCalculado | null = (() => {
    switch (aba) {
      case 'padrao': {
        let numero = resultadoNum;
        if (numero === null && expressao.trim()) {
          try {
            numero = avaliarExpressao(expressao);
          } catch {
            numero = null;
          }
        }
        return numero !== null ? { tipo: 'numero', numero } : null;
      }
      case 'datas':
        if (modoDatas === 'diferenca') {
          return resDatas ? { tipo: 'numero', numero: resDatas.dias } : null;
        }
        return resDataSoma ? { tipo: 'data', data: resDataSoma } : null;
      case 'horas':
        if (modoHoras === 'diferenca') {
          return resHoras ? { tipo: 'hora', hora: resHoras.real } : null;
        }
        return totalHoraSoma !== null
          ? { tipo: 'hora', hora: formatarHora(totalHoraSoma) }
          : null;
      case 'conversoes':
        return convertido !== null ? { tipo: 'numero', numero: convertido } : null;
      default:
        return null;
    }
  })();

  const campoAlvo = isOpen ? getCampoAlvo() : null;

  const enviarResultado = () => {
    setErroEnvio(null);
    const alvo = getCampoAlvo();
    if (!alvo) {
      setErroEnvio('Nenhum campo selecionado. Clique em um campo do formulário antes de abrir a calculadora.');
      return;
    }
    if (!valorEnviar) {
      setErroEnvio('Faça um cálculo antes de enviar.');
      return;
    }
    const mensagem = enviarParaCampo(alvo, valorEnviar);
    if (mensagem) {
      setErroEnvio(mensagem);
      return;
    }
    onClose();
    setTimeout(() => focarCampoAlvo(alvo), 0);
  };

  return createPortal(
    <Modal isOpen={isOpen} onClose={onClose} title="Calculadora" maxWidth="max-w-2xl">
      <div data-calculadora>
        <div className="flex gap-1 p-1 bg-bg-muted rounded-lg mb-4">
          {ABAS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setAba(item.id)}
            className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
              aba === item.id
                ? 'bg-bg-card text-accent-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {aba === 'padrao' && (
        <div className="space-y-3">
          <div className="bg-bg-muted rounded-lg p-4 text-right">
            <input
              value={expressao}
              onChange={(e) => {
                setExpressao(e.target.value);
                setResultado(null);
                setResultadoNum(null);
                setErro(null);
                setResetProximo(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') calcular();
              }}
              placeholder="0"
              className="w-full bg-transparent text-right text-2xl font-mono text-text-primary focus:outline-none"
            />
            <div
              className={`mt-1 text-sm font-mono min-h-5 break-all ${
                erro ? 'text-accent-red' : 'text-text-secondary'
              }`}
            >
              {erro ?? (resultado !== null ? `= ${resultado}` : '\u00A0')}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <Tecla variante="acao" onClick={limpar}>C</Tecla>
            <Tecla onClick={apagar}><Delete size={18} className="mx-auto" /></Tecla>
            <Tecla variante="operador" onClick={() => inserir('(')}>(</Tecla>
            <Tecla variante="operador" onClick={() => inserir(')')}>)</Tecla>

            <Tecla onClick={() => inserir('7')}>7</Tecla>
            <Tecla onClick={() => inserir('8')}>8</Tecla>
            <Tecla onClick={() => inserir('9')}>9</Tecla>
            <Tecla variante="operador" onClick={() => inserir('÷')}>÷</Tecla>

            <Tecla onClick={() => inserir('4')}>4</Tecla>
            <Tecla onClick={() => inserir('5')}>5</Tecla>
            <Tecla onClick={() => inserir('6')}>6</Tecla>
            <Tecla variante="operador" onClick={() => inserir('×')}>×</Tecla>

            <Tecla onClick={() => inserir('1')}>1</Tecla>
            <Tecla onClick={() => inserir('2')}>2</Tecla>
            <Tecla onClick={() => inserir('3')}>3</Tecla>
            <Tecla variante="operador" onClick={() => inserir('-')}>−</Tecla>

            <Tecla onClick={alternarSinal}>±</Tecla>
            <Tecla onClick={() => inserir('0')}>0</Tecla>
            <Tecla onClick={() => inserir(',')}>,</Tecla>
            <Tecla variante="operador" onClick={() => inserir('+')}>+</Tecla>
          </div>

          <button type="button" onClick={calcular} className="btn-primary w-full text-lg">=</button>
        </div>
      )}

      {aba === 'datas' && (
        <div>
          <SeletorSegmentado valor={modoDatas} onChange={setModoDatas} opcoes={MODOS} />

          {modoDatas === 'diferenca' ? (
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="label-field">Data inicial</label>
                  <input
                    className="input-field"
                    inputMode="numeric"
                    placeholder="dd/mm/aaaa"
                    value={dataInicio}
                    onChange={(e) => setDataInicio(mascaraData(e.target.value))}
                  />
                </div>
                <div>
                  <label className="label-field">Data final</label>
                  <input
                    className="input-field"
                    inputMode="numeric"
                    placeholder="dd/mm/aaaa"
                    value={dataFim}
                    onChange={(e) => setDataFim(mascaraData(e.target.value))}
                  />
                </div>
              </div>

              {resDatas ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                  <Estatistica titulo="Dias" valor={formatarNumero(resDatas.dias, 0)} />
                  <Estatistica titulo="Meses" valor={formatarNumero(resDatas.meses, 0)} />
                  <Estatistica titulo="Anos" valor={formatarNumero(resDatas.anos, 0)} />
                  <Estatistica
                    titulo="Real"
                    valor={`${resDatas.real.anos}a ${resDatas.real.meses}m ${resDatas.real.dias}d`}
                  />
                </div>
              ) : (
                <p className="mt-4 text-sm text-text-muted">
                  Informe as duas datas para calcular a diferença.
                </p>
              )}
            </div>
          ) : (
            <div>
              <div>
                <label className="label-field">Data base</label>
                <input
                  className="input-field"
                  inputMode="numeric"
                  placeholder="dd/mm/aaaa"
                  value={dataBase}
                  onChange={(e) => setDataBase(mascaraData(e.target.value))}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                <div>
                  <label className="label-field">Operação</label>
                  <select
                    className="input-field"
                    value={opData}
                    onChange={(e) => setOpData(e.target.value as Operacao)}
                  >
                    <option value="somar">Somar (+)</option>
                    <option value="subtrair">Subtrair (−)</option>
                  </select>
                </div>
                <div>
                  <label className="label-field">Unidade</label>
                  <select
                    className="input-field"
                    value={unidadeData}
                    onChange={(e) => setUnidadeData(e.target.value as UnidadeData)}
                  >
                    <option value="dias">Dias</option>
                    <option value="meses">Meses</option>
                    <option value="anos">Anos</option>
                  </select>
                </div>
              </div>

              <div className="mt-3">
                <label className="label-field">Quantidade</label>
                <input
                  className="input-field"
                  inputMode="numeric"
                  placeholder="0"
                  value={qtdData}
                  onChange={(e) => setQtdData(e.target.value.replace(/\D/g, '').slice(0, 6))}
                />
              </div>

              {resDataSoma ? (
                <div className="mt-4 bg-bg-muted rounded-lg p-4 text-center">
                  <div className="text-xs text-text-muted">Resultado</div>
                  <div className="text-2xl font-semibold text-text-primary">
                    {formatarDataBR(resDataSoma)}
                  </div>
                  <div className="text-sm text-text-secondary capitalize">
                    {diaDaSemana(resDataSoma)}
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-sm text-text-muted">
                  Informe a data base e a quantidade.
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {aba === 'horas' && (
        <div>
          <SeletorSegmentado valor={modoHoras} onChange={setModoHoras} opcoes={MODOS} />

          {modoHoras === 'diferenca' ? (
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="label-field">Hora inicial</label>
                  <input
                    className="input-field"
                    inputMode="numeric"
                    placeholder="hh:mm:ss"
                    value={horaInicio}
                    onChange={(e) => setHoraInicio(mascaraHora(e.target.value))}
                  />
                </div>
                <div>
                  <label className="label-field">Hora final</label>
                  <input
                    className="input-field"
                    inputMode="numeric"
                    placeholder="hh:mm:ss"
                    value={horaFim}
                    onChange={(e) => setHoraFim(mascaraHora(e.target.value))}
                  />
                </div>
              </div>

              {resHoras ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                  <Estatistica titulo="Real" valor={resHoras.real} />
                  <Estatistica titulo="Horas" valor={formatarNumero(resHoras.horas, 0)} />
                  <Estatistica titulo="Minutos" valor={formatarNumero(resHoras.minutos, 0)} />
                  <Estatistica titulo="Segundos" valor={formatarNumero(resHoras.segundos, 0)} />
                </div>
              ) : (
                <p className="mt-4 text-sm text-text-muted">
                  Informe as duas horas para calcular a diferença.
                </p>
              )}
            </div>
          ) : (
            <div>
              <div>
                <label className="label-field">Hora base</label>
                <input
                  className="input-field"
                  inputMode="numeric"
                  placeholder="hh:mm:ss"
                  value={horaBase}
                  onChange={(e) => setHoraBase(mascaraHora(e.target.value))}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                <div>
                  <label className="label-field">Operação</label>
                  <select
                    className="input-field"
                    value={opHora}
                    onChange={(e) => setOpHora(e.target.value as Operacao)}
                  >
                    <option value="somar">Somar (+)</option>
                    <option value="subtrair">Subtrair (−)</option>
                  </select>
                </div>
                <div>
                  <label className="label-field">Unidade</label>
                  <select
                    className="input-field"
                    value={unidadeHora}
                    onChange={(e) => setUnidadeHora(e.target.value as UnidadeHora)}
                  >
                    <option value="horas">Horas</option>
                    <option value="minutos">Minutos</option>
                    <option value="segundos">Segundos</option>
                  </select>
                </div>
              </div>

              <div className="mt-3">
                <label className="label-field">Quantidade</label>
                <input
                  className="input-field"
                  inputMode="numeric"
                  placeholder="0"
                  value={qtdHora}
                  onChange={(e) => setQtdHora(e.target.value.replace(/\D/g, '').slice(0, 6))}
                />
              </div>

              {totalHoraSoma !== null ? (
                <div className="mt-4 bg-bg-muted rounded-lg p-4 text-center">
                  <div className="text-xs text-text-muted">Resultado</div>
                  <div className="text-2xl font-semibold font-mono text-text-primary">
                    {formatarHora(totalHoraSoma)}
                  </div>
                  {deslocamentoDias !== 0 && (
                    <div className="text-sm text-text-secondary">
                      {deslocamentoDias > 0 ? '+' : ''}
                      {deslocamentoDias} dia{Math.abs(deslocamentoDias) > 1 ? 's' : ''}
                    </div>
                  )}
                </div>
              ) : (
                <p className="mt-4 text-sm text-text-muted">
                  Informe a hora base e a quantidade.
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {aba === 'conversoes' && (
        <div>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="label-field">Categoria</label>
              <select
                className="input-field"
                value={categoriaId}
                onChange={(e) => setCategoriaId(e.target.value)}
              >
                {CATEGORIAS_CONVERSAO.map((item) => (
                  <option key={item.id} value={item.id}>{item.nome}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-field">De</label>
              <select
                className="input-field"
                value={origemId}
                onChange={(e) => setOrigemId(e.target.value)}
              >
                {categoria.unidades.map((u) => (
                  <option key={u.id} value={u.id}>{u.nome}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-field">Para</label>
              <select
                className="input-field"
                value={destinoId}
                onChange={(e) => setDestinoId(e.target.value)}
              >
                {categoria.unidades.map((u) => (
                  <option key={u.id} value={u.id}>{u.nome}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={trocarUnidades}
            className="mt-3 inline-flex items-center gap-2 text-sm text-accent-primary hover:underline"
          >
            <ArrowLeftRight size={16} /> Inverter unidades
          </button>

          <div className="mt-3">
            <label className="label-field">Valor</label>
            <input
              className="input-field"
              inputMode="decimal"
              placeholder="0"
              value={valorConversao}
              onChange={(e) => setValorConversao(e.target.value)}
            />
          </div>

          {convertido !== null && unidadeDestino && (
            <div className="mt-4 bg-bg-muted rounded-lg p-4 text-center">
              <div className="text-xs text-text-muted">Resultado</div>
              <div className="text-2xl font-semibold text-text-primary break-all">
                {formatarNumero(convertido)} {unidadeDestino.simbolo}
              </div>
            </div>
          )}
        </div>
      )}

        <div className="mt-4 pt-4 border-t border-border-subtle flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            {campoAlvo ? (
              <p className="text-xs text-text-muted truncate">
                Enviar para:{' '}
                <span className="text-text-secondary">{rotuloCampo(campoAlvo)}</span>
              </p>
            ) : (
              <p className="text-xs text-text-muted">
                Clique em um campo do formulário antes de abrir a calculadora.
              </p>
            )}
            {erroEnvio && <p className="text-xs text-accent-red mt-1">{erroEnvio}</p>}
          </div>
          <button
            type="button"
            onClick={enviarResultado}
            disabled={!valorEnviar}
            className="btn-primary shrink-0"
            title="Enviar resultado para o campo selecionado"
          >
            Enviar
          </button>
        </div>
      </div>
    </Modal>,
    document.body
  );
}
