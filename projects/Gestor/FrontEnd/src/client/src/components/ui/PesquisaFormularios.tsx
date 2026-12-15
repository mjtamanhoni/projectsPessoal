import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useModule } from '@/context/ModuleContext';
import { useAuth } from '@/context/AuthContext';
import { formRouteMap } from '@/lib/permissions';

interface Resultado {
  nome: string;
  descricao: string;
  modulo: string;
  rota: string;
}

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function PesquisaFormularios() {
  const { menuData } = useModule();
  const { temAcesso } = useAuth();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(0);

  const itens = useMemo(() => {
    const vistos = new Set<string>();
    const lista: Resultado[] = [];
    for (const mod of menuData) {
      for (const form of mod.formularios) {
        const rota = formRouteMap[form.nome];
        if (!rota || vistos.has(form.nome)) continue;
        if (!temAcesso(rota)) continue;
        vistos.add(form.nome);
        lista.push({
          nome: form.nome,
          descricao: form.descricao || '',
          modulo: mod.nome,
          rota,
        });
      }
    }
    return lista;
  }, [menuData, temAcesso]);

  const resultados = useMemo(() => {
    const termo = normalizar(query);
    const base = termo
      ? itens.filter(
          (item) =>
            normalizar(item.nome).includes(termo) ||
            normalizar(item.descricao).includes(termo)
        )
      : itens;
    return base.slice(0, 8);
  }, [itens, query]);

  useEffect(() => {
    setAtivo(0);
  }, [query]);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setAberto(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, []);

  const selecionar = (item: Resultado) => {
    navigate(item.rota);
    setQuery('');
    setAberto(false);
    inputRef.current?.blur();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setAberto(true);
      setAtivo((v) => Math.min(v + 1, resultados.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setAtivo((v) => Math.max(v - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = resultados[ativo];
      if (item) selecionar(item);
    } else if (e.key === 'Escape') {
      setAberto(false);
      inputRef.current?.blur();
    }
  };

  const mostrarLista = aberto && resultados.length > 0;

  return (
    <div ref={containerRef} className="relative hidden md:block w-56 lg:w-72 shrink-0">
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setAberto(true);
          }}
          onFocus={() => setAberto(true)}
          onKeyDown={onKeyDown}
          placeholder="Pesquisar tela ou descrição..."
          aria-label="Pesquisar formulário por nome ou descrição"
          className="w-full pl-9 pr-3 py-2 bg-background-input border border-border-primary rounded-lg text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent-blue"
        />
      </div>

      {mostrarLista && (
        <ul className="absolute left-0 right-0 mt-1 max-h-80 overflow-y-auto bg-bg-card border border-border-subtle rounded-lg shadow-lg z-50 py-1">
          {resultados.map((item, idx) => (
            <li key={`${item.nome}-${item.rota}`}>
              <button
                type="button"
                onMouseEnter={() => setAtivo(idx)}
                onClick={() => selecionar(item)}
                className={`w-full text-left px-3 py-2 transition-colors ${
                  idx === ativo ? 'bg-background-hover' : ''
                }`}
              >
                <span className="block text-xs font-medium text-text-primary truncate">{item.nome}</span>
                <span className="block text-[11px] text-text-muted truncate">
                  {item.descricao || item.modulo}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {aberto && query.trim() && resultados.length === 0 && (
        <div className="absolute left-0 right-0 mt-1 bg-bg-card border border-border-subtle rounded-lg shadow-lg z-50 px-3 py-3 text-[11px] text-text-muted">
          Nenhum formulário encontrado.
        </div>
      )}
    </div>
  );
}
