import { useState } from 'react';
import { Printer, Trash2, X } from 'lucide-react';
import {
  agruparPorDia,
  horaLocal,
  rotuloTipo,
  type ItemHistorico,
} from '@/lib/calculadoraHistorico';

interface HistoricoPanelProps {
  itens: ItemHistorico[];
  onRemover: (id: string) => void;
  onLimparDia: (dia: string) => void;
  onLimparTudo: () => void;
  onImprimir: () => void;
}

export function HistoricoPanel({
  itens,
  onRemover,
  onLimparDia,
  onLimparTudo,
  onImprimir,
}: HistoricoPanelProps) {
  const [confirmarTudo, setConfirmarTudo] = useState(false);

  if (itens.length === 0) {
    return (
      <p className="text-sm text-text-muted py-8 text-center">
        Nenhum cálculo no histórico ainda.
      </p>
    );
  }

  const grupos = agruparPorDia(itens);

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="text-xs text-text-muted">
          {itens.length} cálculo{itens.length > 1 ? 's' : ''} salvo{itens.length > 1 ? 's' : ''}
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center gap-1 text-xs text-text-secondary hover:text-accent-primary"
            onClick={onImprimir}
            title="Imprimir histórico"
          >
            <Printer size={14} /> Imprimir
          </button>
          {confirmarTudo ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-accent-red">Limpar tudo?</span>
              <button
                type="button"
                className="text-xs font-medium text-accent-red hover:underline"
                onClick={() => {
                  onLimparTudo();
                  setConfirmarTudo(false);
                }}
              >
                Sim
              </button>
              <button
                type="button"
                className="text-xs text-text-secondary hover:underline"
                onClick={() => setConfirmarTudo(false)}
              >
                Não
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="inline-flex items-center gap-1 text-xs text-text-secondary hover:text-accent-red"
              onClick={() => setConfirmarTudo(true)}
            >
              <Trash2 size={14} /> Limpar tudo
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
        {grupos.map((grupo) => (
          <div key={grupo.dia}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-text-secondary">
                {grupo.label}
              </span>
              <button
                type="button"
                className="text-[11px] text-text-muted hover:text-accent-red"
                onClick={() => onLimparDia(grupo.dia)}
              >
                Limpar dia
              </button>
            </div>
            <div className="space-y-1.5">
              {grupo.itens.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-2 rounded-lg bg-bg-muted px-2.5 py-2"
                >
                  <span className="text-[11px] font-mono text-text-muted pt-0.5">
                    {horaLocal(item.criadoEm)}
                  </span>
                  <span className="text-[10px] font-medium text-accent-primary bg-accent-light rounded px-1.5 py-0.5 shrink-0">
                    {rotuloTipo(item.tipo)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-mono text-text-primary break-all">
                      {item.expressao}
                    </div>
                    <div className="text-sm font-semibold text-text-primary break-all">
                      = {item.resultado}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="p-1 rounded hover:bg-bg-card text-text-muted hover:text-accent-red shrink-0"
                    title="Remover do histórico"
                    onClick={() => onRemover(item.id)}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
