import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Delete } from 'lucide-react';
import { Tecla } from './Tecla';
import {
  BASES_PROGRAMADOR,
  TAMANHOS_PROGRAMADOR,
  calcularProgramador,
  digitoValido,
  formatarNaBase,
  mascara,
  parseNaBase,
  paraNumeroSeguro,
  simboloOperador,
  type BaseProgramador,
  type OperadorProgramador,
} from '@/lib/programador';

interface ProgramadorPanelProps {
  onResultado: (valor: number | null) => void;
  onRegistrar: (expressao: string, resultado: string) => void;
  limparSignal?: number;
}

export function ProgramadorPanel({ onResultado, onRegistrar, limparSignal }: ProgramadorPanelProps) {
  const [base, setBase] = useState<BaseProgramador>(10);
  const [bits, setBits] = useState(64);
  const [entrada, setEntrada] = useState('0');
  const [acumulado, setAcumulado] = useState<bigint | null>(null);
  const [operador, setOperador] = useState<OperadorProgramador | null>(null);
  const [mostrandoResultado, setMostrandoResultado] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sinalLimparRef = useRef(limparSignal);

  const valorEntrada = parseNaBase(entrada, base) ?? 0n;
  const valorDisplay = entrada !== '' ? valorEntrada : (acumulado ?? 0n);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    onResultado(paraNumeroSeguro(valorDisplay));
  }, [valorDisplay, onResultado]);

  const digito = (d: string) => {
    if (!digitoValido(d, base)) return;
    setErro(null);
    if (mostrandoResultado) {
      setEntrada(d);
      setMostrandoResultado(false);
      return;
    }
    setEntrada((prev) => {
      const limpo = prev === '0' ? '' : prev;
      return (limpo + d).slice(0, 64);
    });
  };

  const duploZero = () => {
    setErro(null);
    if (mostrandoResultado) {
      setEntrada('0');
      setMostrandoResultado(false);
      return;
    }
    setEntrada((prev) => {
      const limpo = prev === '0' ? '' : prev;
      return (limpo + '00').slice(0, 64);
    });
  };

  const aplicarOperador = (op: OperadorProgramador) => {
    setErro(null);
    const valor = valorDisplay;

    if (op === 'NOT') {
      const resultado = calcularProgramador(valor, null, 'NOT', bits);
      const texto = formatarNaBase(resultado, base, bits);
      setEntrada(texto);
      setMostrandoResultado(true);
      setAcumulado(null);
      setOperador(null);
      onRegistrar(`NOT ${formatarNaBase(valor, base, bits)}`, texto);
      return;
    }

    if (acumulado === null) {
      setAcumulado(valor);
    } else if (operador && entrada !== '') {
      try {
        setAcumulado(calcularProgramador(acumulado, valor, operador, bits));
      } catch (e) {
        setErro(e instanceof Error ? e.message : 'Erro');
        return;
      }
    }
    setOperador(op);
    setEntrada('');
    setMostrandoResultado(false);
  };

  const igual = () => {
    if (operador === null || acumulado === null) return;
    const valor = entrada !== '' ? valorEntrada : acumulado;
    try {
      const resultado = calcularProgramador(acumulado, valor, operador, bits);
      const texto = formatarNaBase(resultado, base, bits);
      const expressao = `${formatarNaBase(acumulado, base, bits)} ${simboloOperador(operador)} ${formatarNaBase(valor, base, bits)}`;
      setEntrada(texto);
      setMostrandoResultado(true);
      setAcumulado(null);
      setOperador(null);
      setErro(null);
      onRegistrar(expressao, texto);
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro');
    }
  };

  const limpar = () => {
    setEntrada('0');
    setAcumulado(null);
    setOperador(null);
    setMostrandoResultado(false);
    setErro(null);
  };

  useEffect(() => {
    if (limparSignal === undefined) return;
    if (sinalLimparRef.current === limparSignal) return;
    sinalLimparRef.current = limparSignal;
    limpar();
    inputRef.current?.focus();
  }, [limparSignal]);

  const apagar = () => {
    setErro(null);
    if (mostrandoResultado) {
      setEntrada('0');
      setMostrandoResultado(false);
      return;
    }
    setEntrada((p) => (p.length <= 1 ? '0' : p.slice(0, -1)));
  };

  const mudarBase = (nova: BaseProgramador) => {
    if (entrada !== '') setEntrada(formatarNaBase(valorEntrada, nova, bits));
    setBase(nova);
  };

  const mudarBits = (novosBits: number) => {
    setBits(novosBits);
    setAcumulado((prev) => (prev === null ? null : mascara(prev, novosBits)));
    if (entrada !== '') {
      setEntrada(formatarNaBase(mascara(valorEntrada, novosBits), base, novosBits));
    }
  };

  const aoTeclar = (e: KeyboardEvent<HTMLInputElement>) => {
    const tecla = e.key;
    if (tecla === 'Enter' || tecla === '=') {
      e.preventDefault();
      igual();
      return;
    }
    if (tecla === 'Backspace') {
      e.preventDefault();
      apagar();
      return;
    }
    if (tecla === 'Escape') return;

    if (
      (tecla === 'c' || tecla === 'C') &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      e.preventDefault();
      limpar();
      return;
    }

    const maiuscula = tecla.toUpperCase();
    if (digitoValido(maiuscula, base)) {
      e.preventDefault();
      digito(maiuscula);
      return;
    }
    const mapaOperadores: Record<string, OperadorProgramador> = {
      '+': '+',
      '-': '-',
      '*': '*',
      x: '*',
      X: '*',
      '/': '/',
      '&': 'AND',
      '|': 'OR',
      '^': 'XOR',
      '~': 'NOT',
      '<': 'LSH',
      '>': 'RSH',
    };
    const operadorTeclado = mapaOperadores[tecla];
    if (operadorTeclado) {
      e.preventDefault();
      aplicarOperador(operadorTeclado);
    }
  };

  const hexAtivo = base === 16;
  const tamanho = TAMANHOS_PROGRAMADOR.find((t) => t.bits === bits)?.id ?? '';

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs text-text-muted">Tamanho</span>
          <select
            className="input-field w-auto py-1 text-sm"
            value={bits}
            onChange={(e) => mudarBits(Number(e.target.value))}
          >
            {TAMANHOS_PROGRAMADOR.map((item) => (
              <option key={item.id} value={item.bits}>
                {item.id}
              </option>
            ))}
          </select>
        </div>
        <span className="text-xs text-text-muted">{erro ?? `${tamanho} · base ${base}`}</span>
      </div>

      <div className="bg-bg-muted rounded-lg p-3 space-y-1 font-mono text-sm">
        {BASES_PROGRAMADOR.map((item) => {
          const ativo = base === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => mudarBase(item.id)}
              className={`w-full flex items-start justify-between gap-3 rounded px-2 py-1 text-left transition-colors ${
                ativo
                  ? 'bg-bg-card text-accent-primary shadow-sm'
                  : 'text-text-secondary hover:bg-bg-card/60'
              }`}
            >
              <span className="text-[11px] font-semibold w-9 shrink-0 pt-0.5">{item.label}</span>
              <span className="flex-1 text-right break-all">{formatarNaBase(valorDisplay, item.id, bits)}</span>
            </button>
          );
        })}
      </div>

      <div className="bg-bg-muted rounded-lg p-4 text-right">
        <input
          ref={inputRef}
          readOnly
          value={formatarNaBase(valorDisplay, base, bits)}
          onKeyDown={aoTeclar}
          className="w-full bg-transparent text-right text-2xl font-mono text-text-primary focus:outline-none cursor-default"
          aria-label="Visor da calculadora programador"
        />
      </div>

      <div className="grid grid-cols-6 gap-2">
        {['A', 'B', 'C', 'D', 'E', 'F'].map((letra) => (
          <Tecla
            key={letra}
            variante="funcao"
            disabled={!hexAtivo}
            onClick={() => digito(letra)}
          >
            {letra}
          </Tecla>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-2">
        <Tecla variante="operador" onClick={() => aplicarOperador('AND')}>AND</Tecla>
        <Tecla variante="operador" onClick={() => aplicarOperador('OR')}>OR</Tecla>
        <Tecla variante="operador" onClick={() => aplicarOperador('XOR')}>XOR</Tecla>
        <Tecla variante="operador" onClick={() => aplicarOperador('NOT')}>NOT</Tecla>

        <Tecla variante="funcao" onClick={() => aplicarOperador('LSH')}>LSH</Tecla>
        <Tecla variante="funcao" onClick={() => aplicarOperador('RSH')}>RSH</Tecla>
        <Tecla variante="acao" onClick={limpar}>C</Tecla>
        <Tecla onClick={apagar}>
          <Delete size={18} className="mx-auto" />
        </Tecla>

        <Tecla disabled={!digitoValido('7', base)} onClick={() => digito('7')}>7</Tecla>
        <Tecla disabled={!digitoValido('8', base)} onClick={() => digito('8')}>8</Tecla>
        <Tecla disabled={!digitoValido('9', base)} onClick={() => digito('9')}>9</Tecla>
        <Tecla variante="operador" onClick={() => aplicarOperador('/')}>÷</Tecla>

        <Tecla disabled={!digitoValido('4', base)} onClick={() => digito('4')}>4</Tecla>
        <Tecla disabled={!digitoValido('5', base)} onClick={() => digito('5')}>5</Tecla>
        <Tecla disabled={!digitoValido('6', base)} onClick={() => digito('6')}>6</Tecla>
        <Tecla variante="operador" onClick={() => aplicarOperador('*')}>×</Tecla>

        <Tecla disabled={!digitoValido('1', base)} onClick={() => digito('1')}>1</Tecla>
        <Tecla disabled={!digitoValido('2', base)} onClick={() => digito('2')}>2</Tecla>
        <Tecla disabled={!digitoValido('3', base)} onClick={() => digito('3')}>3</Tecla>
        <Tecla variante="operador" onClick={() => aplicarOperador('-')}>−</Tecla>

        <Tecla disabled={!digitoValido('0', base)} onClick={() => digito('0')}>0</Tecla>
        <Tecla disabled={!digitoValido('0', base)} onClick={duploZero}>00</Tecla>
        <Tecla variante="primario" onClick={igual}>=</Tecla>
        <Tecla variante="operador" onClick={() => aplicarOperador('+')}>+</Tecla>
      </div>
    </div>
  );
}
