import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeftRight, Delete, HelpCircle } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { useAuth } from '@/context/AuthContext';
import { Tecla } from '@/components/calculadora/Tecla';
import { CientificaPanel } from '@/components/calculadora/CientificaPanel';
import { ProgramadorPanel } from '@/components/calculadora/ProgramadorPanel';
import { HistoricoPanel } from '@/components/calculadora/HistoricoPanel';
import { MemoHistorico } from '@/components/calculadora/MemoHistorico';
import { AjudaCalculadora } from '@/components/calculadora/AjudaCalculadora';
import {
  avaliarExpressao,
  CATEGORIAS_CONVERSAO,
  converterValor,
  diaDaSemana,
  diferencaDatas,
  formatarDataBR,
  formatarHora,
  formatarMoeda,
  formatarNumero,
  formatarTempo,
  mascaraData,
  mascaraHora,
  mascaraTempo,
  numeroParaEntrada,
  operarTempos,
  parseDataBR,
  parseHora,
  parseNumero,
  parseTempo,
  sanitizarEntradaPadrao,
  somarData,
  somarHora,
  tempoEmHoras,
  valorDoTempo,
  type Operacao,
  type UnidadeData,
  type UnidadeHora,
} from '@/lib/calculadora';
import { imprimirHistorico } from '@/lib/calculadoraHistoricoPdf';
import {
  enviarParaCampo,
  focarCampoAlvo,
  getCampoAlvo,
  iniciarRastreamentoCampoAlvo,
  rotuloCampo,
  type ValorCalculado,
} from '@/lib/envioCalculadora';
import {
  adicionarItem,
  carregarHistorico,
  criarItem,
  removerDia,
  removerItem,
  rotuloTipo,
  salvarHistorico,
  type ItemHistorico,
  type TipoCalculo,
} from '@/lib/calculadoraHistorico';

interface CalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ABAS = [
  { id: 'padrao', label: 'Padrão' },
  { id: 'cientifica', label: 'Científica' },
  { id: 'programador', label: 'Programador' },
  { id: 'datas', label: 'Datas' },
  { id: 'horas', label: 'Horas' },
  { id: 'conversoes', label: 'Conversões' },
  { id: 'historico', label: 'Histórico' },
] as const;

type AbaId = (typeof ABAS)[number]['id'];

const MODOS = [
  { id: 'diferenca', label: 'Diferença' },
  { id: 'soma', label: 'Somar / Subtrair' },
] as const;

const MODOS_HORAS = [
  { id: 'somar', label: 'Somar' },
  { id: 'subtrair', label: 'Diferença' },
  { id: 'valor', label: '× Valor' },
  { id: 'quantidade', label: 'Quantidade' },
] as const;

type ModoHoras = (typeof MODOS_HORAS)[number]['id'];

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
  const { user } = useAuth();
  const [aba, setAba] = useState<AbaId>('padrao');
  const [ajudaAberta, setAjudaAberta] = useState(false);
  const [limparSignal, setLimparSignal] = useState(0);
  const [historico, setHistorico] = useState<ItemHistorico[]>(() => carregarHistorico(user?.id));
  const [resultadoCientifica, setResultadoCientifica] = useState<number | null>(null);
  const [resultadoProgramador, setResultadoProgramador] = useState<number | null>(null);
  const inputPadraoRef = useRef<HTMLInputElement>(null);

  const [expressao, setExpressao] = useState('');
  const [resultado, setResultado] = useState<string | null>(null);
  const [resultadoNum, setResultadoNum] = useState<number | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [resetProximo, setResetProximo] = useState(false);

  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');

  const [modoDatas, setModoDatas] = useState<'diferenca' | 'soma'>('diferenca');
  const [dataBase, setDataBase] = useState('');
  const [qtdData, setQtdData] = useState('');
  const [unidadeData, setUnidadeData] = useState<UnidadeData>('dias');
  const [opData, setOpData] = useState<Operacao>('somar');

  const [modoHoras, setModoHoras] = useState<ModoHoras>('somar');
  const [tempoA, setTempoA] = useState('');
  const [tempoB, setTempoB] = useState('');
  const [valorHora, setValorHora] = useState('');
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
    setHistorico(carregarHistorico(user?.id));
  }, [user?.id]);

  useEffect(() => {
    if (isOpen) {
      setAba('padrao');
      setAjudaAberta(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || aba !== 'padrao') return;
    const timer = window.setTimeout(() => inputPadraoRef.current?.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [isOpen, aba]);

  const registrar = useCallback(
    (tipo: TipoCalculo, expressao: string, resultado: string) => {
      setHistorico((prev) => {
        const novo = adicionarItem(prev, criarItem(tipo, expressao, resultado));
        salvarHistorico(novo, user?.id);
        return novo;
      });
    },
    [user?.id]
  );

  const removerDoHistorico = (id: string) => {
    setHistorico((prev) => {
      const novo = removerItem(prev, id);
      salvarHistorico(novo, user?.id);
      return novo;
    });
  };

  const limparDiaHistorico = (dia: string) => {
    setHistorico((prev) => {
      const novo = removerDia(prev, dia);
      salvarHistorico(novo, user?.id);
      return novo;
    });
  };

  const limparTudoHistorico = () => {
    setHistorico([]);
    salvarHistorico([], user?.id);
  };

  const imprimirHistoricoCompleto = () => {
    imprimirHistorico(historico, 'Histórico da Calculadora');
  };

  useEffect(() => {
    setErroEnvio(null);
  }, [isOpen, aba, modoDatas, modoHoras]);

  useEffect(() => {
    const selecionada = CATEGORIAS_CONVERSAO.find((c) => c.id === categoriaId);
    if (!selecionada) return;
    setOrigemId(selecionada.unidades[0].id);
    setDestinoId(selecionada.unidades[1]?.id ?? selecionada.unidades[0].id);
  }, [categoriaId]);

  const limpar = () => {
    setExpressao('');
    setResultado(null);
    setResultadoNum(null);
    setErro(null);
    setResetProximo(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (ajudaAberta) setAjudaAberta(false);
        else onClose();
        return;
      }
      if (ajudaAberta) return;
      if (e.key !== 'c' && e.key !== 'C') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (aba === 'padrao') {
        e.preventDefault();
        limpar();
        inputPadraoRef.current?.focus();
      } else if (aba === 'cientifica' || aba === 'programador') {
        e.preventDefault();
        setLimparSignal((s) => s + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, aba, ajudaAberta]);

  const apagar = () => {
    setExpressao((p) => p.slice(0, -1));
    setResultado(null);
    setResultadoNum(null);
    setErro(null);
  };

  const inserir = (token: string) => {
    const operadores = ['+', '-', '×', '÷', '*', '/', '(', ')'];
    const ehOperador = operadores.includes(token);
    setErro(null);
    if (resetProximo) {
      const base = numeroParaEntrada(resultadoNum ?? 0);
      if (ehOperador) {
        const prefixo = base.startsWith('-') ? `(${base})` : base;
        setExpressao(`${prefixo}${token === '(' ? '×(' : token}`);
      } else {
        setExpressao(token === ',' || token === '.' ? '0,' : token);
      }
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
    if (resetProximo && resultadoNum !== null) {
      setExpressao(numeroParaEntrada(resultadoNum));
      setResultado(null);
      setErro(null);
      return;
    }
    if (!expressao.trim()) return;
    try {
      const valor = avaliarExpressao(expressao);
      const texto = formatarNumero(valor);
      setResultado(texto);
      setResultadoNum(valor);
      setErro(null);
      setResetProximo(true);
      registrar('padrao', expressao, texto);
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

  const tempoASeg = parseTempo(tempoA);
  const tempoBSeg = parseTempo(tempoB);
  const totalTempoDois =
    tempoASeg !== null && tempoBSeg !== null
      ? operarTempos(tempoASeg, tempoBSeg, modoHoras === 'somar' ? 'somar' : 'subtrair')
      : null;

  const valorHoraNum = parseNumero(valorHora);
  const resultadoValor =
    tempoASeg !== null && valorHoraNum !== null ? valorDoTempo(tempoASeg, valorHoraNum) : null;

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
        if (modoHoras === 'somar' || modoHoras === 'subtrair') {
          return totalTempoDois !== null
            ? { tipo: 'hora', hora: formatarTempo(totalTempoDois) }
            : null;
        }
        if (modoHoras === 'valor') {
          return resultadoValor !== null ? { tipo: 'numero', numero: resultadoValor } : null;
        }
        return totalHoraSoma !== null
          ? { tipo: 'hora', hora: formatarHora(totalHoraSoma) }
          : null;
      case 'conversoes':
        return convertido !== null ? { tipo: 'numero', numero: convertido } : null;
      case 'cientifica':
        return resultadoCientifica !== null
          ? { tipo: 'numero', numero: resultadoCientifica }
          : null;
      case 'programador':
        return resultadoProgramador !== null
          ? { tipo: 'numero', numero: resultadoProgramador }
          : null;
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

  const registrarAbaAtual = () => {
    if (!valorEnviar) return;
    switch (aba) {
      case 'datas':
        if (modoDatas === 'diferenca' && resDatas) {
          registrar('datas', `${dataInicio} a ${dataFim}`, `${formatarNumero(resDatas.dias, 0)} dias`);
        } else if (resDataSoma) {
          registrar(
            'datas',
            `${dataBase} ${opData === 'somar' ? '+' : '−'} ${qtdData} ${unidadeData}`,
            formatarDataBR(resDataSoma)
          );
        }
        break;
      case 'horas':
        if (modoHoras === 'somar' && totalTempoDois !== null) {
          registrar('horas', `${tempoA} + ${tempoB}`, formatarTempo(totalTempoDois));
        } else if (modoHoras === 'subtrair' && totalTempoDois !== null) {
          registrar('horas', `${tempoA} − ${tempoB}`, formatarTempo(totalTempoDois));
        } else if (modoHoras === 'valor' && resultadoValor !== null && valorHoraNum !== null) {
          registrar(
            'horas',
            `${tempoA} × ${formatarMoeda(valorHoraNum)}`,
            formatarMoeda(resultadoValor)
          );
        } else if (modoHoras === 'quantidade' && totalHoraSoma !== null) {
          registrar(
            'horas',
            `${horaBase} ${opHora === 'somar' ? '+' : '−'} ${qtdHora} ${unidadeHora}`,
            formatarHora(totalHoraSoma)
          );
        }
        break;
      case 'conversoes':
        if (convertido !== null && unidadeDestino) {
          const origem = categoria.unidades.find((u) => u.id === origemId);
          registrar(
            'conversoes',
            `${valorConversao} ${origem?.simbolo ?? origemId} → ${unidadeDestino.simbolo}`,
            `${formatarNumero(convertido)} ${unidadeDestino.simbolo}`
          );
        }
        break;
      default:
        break;
    }
  };

  return createPortal(
    <Modal
      isOpen={isOpen}
      onClose={ajudaAberta ? () => setAjudaAberta(false) : onClose}
      title={ajudaAberta ? 'Ajuda da Calculadora' : 'Calculadora'}
      maxWidth={ajudaAberta ? 'max-w-3xl' : 'max-w-2xl'}
      headerActions={
        !ajudaAberta ? (
          <button
            type="button"
            onClick={() => setAjudaAberta(true)}
            title="Ajuda da calculadora"
            aria-label="Ajuda da calculadora"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle px-2.5 py-1 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-muted hover:text-accent-primary"
          >
            <HelpCircle size={16} /> Ajuda
          </button>
        ) : undefined
      }
    >
      <div data-calculadora className={ajudaAberta ? 'hidden' : undefined}>
        <div className="flex gap-1 p-1 bg-bg-muted rounded-lg mb-4 overflow-x-auto">
          {ABAS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setAba(item.id)}
            className={`shrink-0 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
              aba === item.id
                ? 'bg-bg-card text-accent-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {aba === 'historico' ? (
        <HistoricoPanel
          itens={historico}
          onRemover={removerDoHistorico}
          onLimparDia={limparDiaHistorico}
          onLimparTudo={limparTudoHistorico}
          onImprimir={imprimirHistoricoCompleto}
        />
      ) : (
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_12rem]">
          <div className="min-w-0 space-y-4">
      {aba === 'padrao' && (
        <div className="space-y-3">
          <div className="bg-bg-muted rounded-lg p-4 text-right">
            <input
              ref={inputPadraoRef}
              value={expressao}
              onChange={(e) => {
                setExpressao(sanitizarEntradaPadrao(e.target.value));
                setResultado(null);
                setResultadoNum(null);
                setErro(null);
                setResetProximo(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  calcular();
                } else if (
                  (e.key === 'c' || e.key === 'C') &&
                  !e.ctrlKey &&
                  !e.metaKey &&
                  !e.altKey
                ) {
                  e.preventDefault();
                  limpar();
                }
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

          <button
            type="button"
            onClick={calcular}
            onMouseDown={(e) => e.preventDefault()}
            className="btn-primary w-full text-lg"
          >
            =
          </button>
        </div>
      )}

      {aba === 'cientifica' && (
        <CientificaPanel
          limparSignal={limparSignal}
          onResultado={setResultadoCientifica}
          onRegistrar={(expressaoCalculada, resultadoCalculado) =>
            registrar('cientifica', expressaoCalculada, resultadoCalculado)
          }
        />
      )}

      {aba === 'programador' && (
        <ProgramadorPanel
          limparSignal={limparSignal}
          onResultado={setResultadoProgramador}
          onRegistrar={(expressaoCalculada, resultadoCalculado) =>
            registrar('programador', expressaoCalculada, resultadoCalculado)
          }
        />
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
          <SeletorSegmentado valor={modoHoras} onChange={setModoHoras} opcoes={MODOS_HORAS} />

          {modoHoras !== 'quantidade' && (
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="label-field">
                    {modoHoras === 'valor' ? 'Tempo' : 'Tempo 1'}
                  </label>
                  <input
                    className="input-field"
                    inputMode="numeric"
                    placeholder="hh:mm:ss"
                    value={tempoA}
                    onChange={(e) => setTempoA(mascaraTempo(e.target.value))}
                  />
                </div>
                {modoHoras === 'valor' ? (
                  <div>
                    <label className="label-field">Valor por hora</label>
                    <input
                      className="input-field"
                      inputMode="decimal"
                      placeholder="R$ 0,00"
                      value={valorHora}
                      onChange={(e) => setValorHora(e.target.value)}
                    />
                  </div>
                ) : (
                  <div>
                    <label className="label-field">Tempo 2</label>
                    <input
                      className="input-field"
                      inputMode="numeric"
                      placeholder="hh:mm:ss"
                      value={tempoB}
                      onChange={(e) => setTempoB(mascaraTempo(e.target.value))}
                    />
                  </div>
                )}
              </div>

              {modoHoras === 'valor' ? (
                resultadoValor !== null && tempoASeg !== null && valorHoraNum !== null ? (
                  <div className="mt-4 bg-bg-muted rounded-lg p-4 text-center">
                    <div className="text-xs text-text-muted">Valor</div>
                    <div className="text-2xl font-semibold text-text-primary">
                      {formatarMoeda(resultadoValor)}
                    </div>
                    <div className="text-sm text-text-secondary">
                      {formatarNumero(tempoEmHoras(tempoASeg), 2)} horas ×{' '}
                      {formatarMoeda(valorHoraNum)}
                    </div>
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-text-muted">
                    Informe o tempo e o valor por hora.
                  </p>
                )
              ) : totalTempoDois !== null ? (
                <div className="mt-4 bg-bg-muted rounded-lg p-4 text-center">
                  <div className="text-xs text-text-muted">Resultado</div>
                  <div className="text-2xl font-semibold font-mono text-text-primary">
                    {formatarTempo(totalTempoDois)}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {formatarNumero(tempoEmHoras(totalTempoDois), 2)} horas
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-sm text-text-muted">
                  Informe os dois tempos (hh:mm:ss).
                </p>
              )}
            </div>
          )}

          {modoHoras === 'quantidade' && (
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

          </div>

          <MemoHistorico
            itens={historico}
            tipo={aba}
            onImprimir={() =>
              imprimirHistorico(
                historico.filter((item) => item.tipo === aba),
                `Memória - ${rotuloTipo(aba)}`
              )
            }
            onAbrirCompleto={() => setAba('historico')}
          />
        </div>
      )}

        {aba !== 'historico' && (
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
          <div className="flex items-center gap-2 shrink-0">
            {['datas', 'horas', 'conversoes'].includes(aba) && valorEnviar && (
              <button
                type="button"
                onClick={registrarAbaAtual}
                className="text-sm px-3 py-2 rounded-lg border border-border-subtle text-text-secondary hover:bg-bg-muted transition-colors"
              >
                Salvar no histórico
              </button>
            )}
            <button
              type="button"
              onClick={enviarResultado}
              disabled={!valorEnviar}
              className="btn-primary"
              title="Enviar resultado para o campo selecionado"
            >
              Enviar
            </button>
          </div>
        </div>
        )}
      </div>
      {ajudaAberta && <AjudaCalculadora onVoltar={() => setAjudaAberta(false)} />}
    </Modal>,
    document.body
  );
}
