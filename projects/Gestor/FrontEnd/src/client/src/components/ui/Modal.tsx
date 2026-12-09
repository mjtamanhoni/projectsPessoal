import { ReactNode, useEffect, useState } from 'react';
import { HelpCircle, X } from 'lucide-react';
import { HelpDialog } from '@/components/help/HelpDialog';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  maxWidth?: string;
  headerActions?: ReactNode;
  helpKey?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = 'max-w-lg',
  headerActions,
  helpKey,
}: ModalProps) {
  const [ajudaAberta, setAjudaAberta] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setAjudaAberta(false);
      return;
    }
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = anterior; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-content ${maxWidth}`} onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 z-10 -mx-6 -mt-6 mb-6 flex items-center justify-between gap-3 border-b border-border-subtle bg-bg-card px-6 py-4">
          <h2 className="min-w-0 truncate text-xl font-semibold text-text-primary">{title}</h2>
          <div className="flex shrink-0 items-center gap-1">
            {headerActions}
            {helpKey && (
              <button
                type="button"
                onClick={() => setAjudaAberta(true)}
                aria-label="Ajuda"
                title="Ajuda"
                className="p-1 rounded-lg hover:bg-bg-muted transition-colors text-text-secondary hover:text-accent-primary"
              >
                <HelpCircle size={20} />
              </button>
            )}
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="p-1 rounded-lg hover:bg-bg-muted transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        {children}
      </div>
      {helpKey && (
        <HelpDialog helpKey={ajudaAberta ? helpKey : null} onClose={() => setAjudaAberta(false)} />
      )}
    </div>
  );
}
