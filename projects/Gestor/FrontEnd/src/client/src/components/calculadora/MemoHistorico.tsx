import { History, Printer } from 'lucide-react';
import {
  horaLocal,
  rotuloTipo,
  type ItemHistorico,
  type TipoCalculo,
} from '@/lib/calculadoraHistorico';

interface MemoHistoricoProps {
  itens: ItemHistorico[];
  tipo: TipoCalculo;
  onImprimir: () => void;
  onAbrirCompleto: () => void;
}

export function MemoHistorico({
  itens,
  tipo,
  onImprimir,
  onAbrirCompleto,
}: MemoHistoricoProps) {
  const doTipo = itens.filter((item) => item.tipo === tipo).slice(0, 40);

  return (
    <aside className="flex min-h-0 flex-col rounded-lg border border-border-subtle bg-bg-muted/60">
      <div className="flex items-center justify-between gap-2 border-b border-border-subtle px-3 py-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <History size={14} className="shrink-0 text-accent-primary" />
          <span className="truncate text-xs font-semibold text-text-primary">
            Memória · {rotuloTipo(tipo)}
          </span>
        </div>
        <button
          type="button"
          onClick={onImprimir}
          disabled={doTipo.length === 0}
          title="Imprimir histórico desta calculadora"
          className="rounded p-1 text-text-secondary transition-colors hover:bg-bg-card hover:text-accent-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Printer size={14} />
        </button>
      </div>

      <div className="max-h-[22rem] min-h-[8rem] flex-1 space-y-1.5 overflow-y-auto p-2">
        {doTipo.length === 0 ? (
          <p className="px-1 py-6 text-center text-[11px] text-text-muted">
            Nenhum cálculo de {rotuloTipo(tipo)} ainda.
          </p>
        ) : (
          doTipo.map((item) => (
            <div
              key={item.id}
              className="rounded-md border border-border-subtle/60 bg-bg-card px-2 py-1.5"
            >
              <div className="font-mono text-[10px] text-text-muted">
                {horaLocal(item.criadoEm)}
              </div>
              <div className="break-all font-mono text-[11px] text-text-secondary">
                {item.expressao}
              </div>
              <div className="break-all font-mono text-xs font-semibold text-text-primary">
                = {item.resultado}
              </div>
            </div>
          ))
        )}
      </div>

      <button
        type="button"
        onClick={onAbrirCompleto}
        className="rounded-b-lg border-t border-border-subtle px-3 py-2 text-[11px] font-medium text-accent-primary transition-colors hover:bg-bg-card"
      >
        Ver histórico completo
      </button>
    </aside>
  );
}
