import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { HelpCircle, Printer, X } from 'lucide-react';
import { getHelp } from './registry';

interface HelpDialogProps {
  helpKey: string | null;
  onClose: () => void;
}

export function HelpDialog({ helpKey, onClose }: HelpDialogProps) {
  const entry = helpKey ? getHelp(helpKey) : undefined;
  const aberto = !!entry;

  useEffect(() => {
    if (!aberto) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('help-print-active');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = anterior;
      document.body.classList.remove('help-print-active');
      window.removeEventListener('keydown', onKey);
    };
  }, [aberto, onClose]);

  if (!entry) return null;
  const Conteudo = entry.Content;

  return createPortal(
    <div
      className="modal-overlay z-[60] help-print-root"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div className="modal-content max-w-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="help-dialog-header sticky top-0 z-10 -mx-6 -mt-6 mb-6 flex items-center justify-between gap-3 border-b border-border-subtle bg-bg-card px-6 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-light text-accent-primary">
              <HelpCircle size={20} />
            </span>
            <h2 className="text-xl font-semibold text-text-primary truncate">Ajuda · {entry.title}</h2>
          </div>
          <div className="flex items-center gap-1 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Imprimir ajuda"
              title="Imprimir ajuda"
              className="p-1 rounded-lg hover:bg-bg-muted transition-colors text-text-secondary hover:text-accent-primary"
            >
              <Printer size={20} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar ajuda"
              className="p-1 rounded-lg hover:bg-bg-muted transition-colors shrink-0"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        <Conteudo />
      </div>
    </div>,
    document.body
  );
}
