import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { HelpCircle, X } from 'lucide-react';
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener('keydown', onKey);
    };
  }, [aberto, onClose]);

  if (!entry) return null;
  const Conteudo = entry.Content;

  return createPortal(
    <div
      className="modal-overlay z-[60]"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div className="modal-content max-w-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-light text-accent-primary">
              <HelpCircle size={20} />
            </span>
            <h2 className="text-xl font-semibold text-text-primary truncate">Ajuda · {entry.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar ajuda"
            className="p-1 rounded-lg hover:bg-bg-muted transition-colors shrink-0"
          >
            <X size={20} />
          </button>
        </div>
        <Conteudo />
      </div>
    </div>,
    document.body
  );
}
