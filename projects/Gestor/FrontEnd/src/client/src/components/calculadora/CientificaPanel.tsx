import { useEffect, useRef, useState } from 'react';
import { Delete, Info } from 'lucide-react';
import { Tecla } from './Tecla';
import {
  avaliarExpressaoCientifica,
  formatarNumeroCientifico,
  numeroParaEntrada,
  sanitizarEntradaCientifica,
  type ModoAngulo,
} from '@/lib/calculadora';

interface CientificaPanelProps {
  onResultado: (valor: number | null) => void;
  onRegistrar: (expressao: string, resultado: string) => void;
  limparSignal?: number;
}

const FUNCOES_SINTAXE = [
  { id: 'sin', rotulo: 'sin(x)' },
  { id: 'cos', rotulo: 'cos(x)' },
  { id: 'tan', rotulo: 'tan(x)' },
  { id: 'asin', rotulo: 'asin(x)' },
  { id: 'acos', rotulo: 'acos(x)' },
  { id: 'atan', rotulo: 'atan(x)' },
  { id: 'log', rotulo: 'log(x)' },
  { id: 'ln', rotulo: 'ln(x)' },
  { id: 'sqrt', rotulo: '√(x)' },
  { id: 'cbrt', rotulo: '∛(x)' },
  { id: 'abs', rotulo: 'abs(x)' },
  { id: 'exp', rotulo: 'exp(x)' },
  { id: 'pot', rotulo: 'x^y' },
  { id: 'fat', rotulo: 'x!' },
  { id: 'pi', rotulo: 'π' },
  { id: 'e', rotulo: 'e' },
  { id: 'pct', rotulo: 'x%' },
] as const;

const SINTAXE_POR_TOKEN: Record<string, string> = {
  'sin(': 'sin',
  'cos(': 'cos',
  'tan(': 'tan',
  'asin(': 'asin',
  'acos(': 'acos',
  'atan(': 'atan',
  'log(': 'log',
  'ln(': 'ln',
  'sqrt(': 'sqrt',
  'cbrt(': 'cbrt',
  'abs(': 'abs',
  'exp(': 'exp',
  '^': 'pot',
  '!': 'fat',
  'π': 'pi',
  e: 'e',
  '%': 'pct',
};

export function CientificaPanel({ onResultado, onRegistrar, limparSignal }: CientificaPanelProps) {
  const [expressao, setExpressao] = useState('');
  const [resultado, setResultado] = useState<string | null>(null);
  const [resultadoNum, setResultadoNum] = useState<number | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [angulo, setAngulo] = useState<ModoAngulo>('grau');
  const [resetProximo, setResetProximo] = useState(false);
  const [sintaxeAtiva, setSintaxeAtiva] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sinalLimparRef = useRef(limparSignal);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!expressao.trim()) {
      onResultado(null);
      return;
    }
    try {
      onResultado(avaliarExpressaoCientifica(expressao, angulo));
    } catch {
      onResultado(null);
    }
  }, [expressao, angulo, onResultado]);

  const limpar = () => {
    setExpressao('');
    setResultado(null);
    setResultadoNum(null);
    setErro(null);
    setResetProximo(false);
  };

  useEffect(() => {
    if (limparSignal === undefined) return;
    if (sinalLimparRef.current === limparSignal) return;
    sinalLimparRef.current = limparSignal;
    limpar();
    inputRef.current?.focus();
  }, [limparSignal]);

  const apagar = () => {
    setExpressao((p) => p.slice(0, -1));
    setResultado(null);
    setResultadoNum(null);
    setErro(null);
  };

  const inserir = (token: string) => {
    setErro(null);
    const sintaxe = SINTAXE_POR_TOKEN[token];
    if (sintaxe) setSintaxeAtiva(sintaxe);
    if (resetProximo) {
      const continua = ['+', '-', '×', '÷', '*', '/', '^', '!', '%', '(', ')'].includes(token);
      if (continua) {
        const base = numeroParaEntrada(resultadoNum ?? 0);
        const prefixo = base.startsWith('-') ? `(${base})` : base;
        setExpressao(`${prefixo}${token}`);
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
    setResultadoNum(null);
  };

  const alternarSinal = () => {
    setErro(null);
    if (resetProximo) {
      const numero = -(resultadoNum ?? 0);
      setExpressao(String(numero).replace('.', ','));
      setResultado(null);
      setResultadoNum(null);
      setResetProximo(false);
      return;
    }
    setExpressao((p) => (p.startsWith('-') ? p.slice(1) : `-${p}`));
    setResultado(null);
    setResultadoNum(null);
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
      const valor = avaliarExpressaoCientifica(expressao, angulo);
      const texto = formatarNumeroCientifico(valor);
      setResultado(texto);
      setResultadoNum(valor);
      setErro(null);
      setResetProximo(true);
      onRegistrar(expressao, texto);
    } catch (e) {
      setResultado(null);
      setResultadoNum(null);
      setErro(e instanceof Error ? e.message : 'Expressão inválida');
      setResetProximo(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1 p-1 bg-bg-muted rounded-lg w-fit">
        {(['grau', 'rad'] as const).map((modo) => (
          <button
            key={modo}
            type="button"
            onClick={() => setAngulo(modo)}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
              angulo === modo
                ? 'bg-bg-card text-accent-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {modo === 'grau' ? 'DEG' : 'RAD'}
          </button>
        ))}
      </div>

      <div className="bg-bg-muted rounded-lg p-4 text-right">
        <input
          ref={inputRef}
          value={expressao}
          onChange={(e) => {
            setExpressao(sanitizarEntradaCientifica(e.target.value));
            setResultado(null);
            setResultadoNum(null);
            setErro(null);
            setResetProximo(false);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              calcular();
              return;
            }
            if ((e.key === 'c' || e.key === 'C') && !e.ctrlKey && !e.metaKey && !e.altKey) {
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

      <div className="rounded-lg border border-accent-primary/40 bg-accent-light px-3 py-2">
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-accent-primary">
          <Info size={13} /> Sintaxe das funções
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FUNCOES_SINTAXE.map((item) => (
            <span
              key={item.id}
              className={`rounded px-1.5 py-0.5 font-mono text-[11px] transition-colors ${
                sintaxeAtiva === item.id
                  ? 'bg-accent-primary text-text-inverse'
                  : 'border border-border-subtle bg-bg-card text-text-secondary'
              }`}
            >
              {item.rotulo}
            </span>
          ))}
        </div>
        <p className="mt-1 text-[10px] text-text-secondary">
          Ex.: <span className="font-mono">sin(30)</span>,{' '}
          <span className="font-mono">log(100)</span>,{' '}
          <span className="font-mono">√(9)</span>, <span className="font-mono">5!</span>
        </p>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <Tecla variante="funcao" onClick={() => inserir('sin(')}>sin</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('cos(')}>cos</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('tan(')}>tan</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('asin(')}>asin</Tecla>

        <Tecla variante="funcao" onClick={() => inserir('acos(')}>acos</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('atan(')}>atan</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('log(')}>log</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('ln(')}>ln</Tecla>

        <Tecla variante="funcao" onClick={() => inserir('sqrt(')}>√</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('cbrt(')}>∛</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('^')}>x^y</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('!')}>x!</Tecla>

        <Tecla variante="funcao" onClick={() => inserir('abs(')}>abs</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('exp(')}>exp</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('π')}>π</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('e')}>e</Tecla>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <Tecla variante="acao" onClick={limpar}>C</Tecla>
        <Tecla onClick={apagar}>
          <Delete size={18} className="mx-auto" />
        </Tecla>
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

        <Tecla variante="funcao" onClick={() => inserir('%')}>%</Tecla>
        <Tecla variante="primario" className="col-span-3" onClick={calcular}>=</Tecla>
      </div>
    </div>
  );
}
