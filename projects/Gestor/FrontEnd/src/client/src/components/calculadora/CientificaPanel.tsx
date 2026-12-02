import { useEffect, useRef, useState } from 'react';
import { Delete } from 'lucide-react';
import { Tecla } from './Tecla';
import {
  avaliarExpressaoCientifica,
  formatarNumeroCientifico,
  type ModoAngulo,
} from '@/lib/calculadora';

interface CientificaPanelProps {
  onResultado: (valor: number | null) => void;
  onRegistrar: (expressao: string, resultado: string) => void;
}

export function CientificaPanel({ onResultado, onRegistrar }: CientificaPanelProps) {
  const [expressao, setExpressao] = useState('');
  const [resultado, setResultado] = useState<string | null>(null);
  const [resultadoNum, setResultadoNum] = useState<number | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [angulo, setAngulo] = useState<ModoAngulo>('grau');
  const [resetProximo, setResetProximo] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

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

  const apagar = () => {
    setExpressao((p) => p.slice(0, -1));
    setResultado(null);
    setResultadoNum(null);
    setErro(null);
  };

  const inserir = (token: string) => {
    setErro(null);
    if (resetProximo) {
      const continua = ['+', '-', '×', '÷', '^', '!', '%'].includes(token);
      if (continua) {
        const texto = String(resultadoNum ?? 0).replace('.', ',');
        const base = (resultadoNum ?? 0) < 0 ? `(${texto})` : texto;
        setExpressao(`${base}${token}`);
      } else {
        setExpressao(token);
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

      <div className="grid grid-cols-5 gap-2">
        <Tecla variante="funcao" onClick={() => inserir('sin(')}>sin</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('cos(')}>cos</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('tan(')}>tan</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('log(')}>log</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('ln(')}>ln</Tecla>

        <Tecla variante="funcao" onClick={() => inserir('sqrt(')}>√</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('^')}>x^y</Tecla>
        <Tecla variante="funcao" onClick={() => inserir('!')}>x!</Tecla>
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
