import type { ReactNode } from 'react';

export type VarianteTecla = 'normal' | 'operador' | 'acao' | 'funcao' | 'primario';

const VARIANTES: Record<VarianteTecla, string> = {
  normal: 'bg-bg-muted text-text-primary hover:bg-border-subtle',
  operador: 'bg-accent-light text-accent-primary hover:bg-accent-light/70',
  acao: 'bg-accent-red/10 text-accent-red hover:bg-accent-red/20',
  funcao: 'bg-bg-card text-text-secondary border border-border-subtle hover:bg-bg-muted',
  primario: 'bg-accent-primary text-white hover:bg-accent-primary/90',
};

interface TeclaProps {
  children: ReactNode;
  onClick: () => void;
  variante?: VarianteTecla;
  className?: string;
  disabled?: boolean;
  title?: string;
}

export function Tecla({
  children,
  onClick,
  variante = 'normal',
  className = '',
  disabled = false,
  title,
}: TeclaProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseDown={(e) => e.preventDefault()}
      disabled={disabled}
      title={title}
      className={`py-3 rounded-lg font-medium transition-colors select-none disabled:opacity-40 disabled:cursor-not-allowed ${VARIANTES[variante]} ${className}`}
    >
      {children}
    </button>
  );
}
