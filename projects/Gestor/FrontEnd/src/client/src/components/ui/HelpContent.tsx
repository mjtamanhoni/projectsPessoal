import type { ReactNode } from 'react';
import { Lightbulb } from 'lucide-react';

type HelpTone = 'accent' | 'neutral' | 'danger';

interface HelpSectionProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  tone?: HelpTone;
  children: ReactNode;
  className?: string;
}

export function HelpContent({ children }: { children: ReactNode }) {
  return <div className="help-content">{children}</div>;
}

export function HelpSection({
  title,
  description,
  icon,
  tone = 'accent',
  children,
  className = '',
}: HelpSectionProps) {
  return (
    <section className={`help-card ${className}`}>
      <header className="help-card-header">
        <span className={`help-card-icon help-card-icon--${tone}`} aria-hidden="true">
          {icon ?? <Lightbulb size={18} />}
        </span>
        <div className="min-w-0">
          <h3 className="help-card-title">{title}</h3>
          {description && <p className="help-card-desc">{description}</p>}
        </div>
      </header>
      <div className="help-body">{children}</div>
    </section>
  );
}

export function HelpItem({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="help-item">
      <code className="help-term">{term}</code>
      <div className="help-item-text">{children}</div>
    </div>
  );
}

export function HelpFormula({ children }: { children: ReactNode }) {
  return <div className="help-formula">{children}</div>;
}

export function HelpNote({ children }: { children: ReactNode }) {
  return (
    <div className="help-note" role="note">
      <Lightbulb size={16} className="help-note-icon" aria-hidden="true" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function HelpKey({ children }: { children: ReactNode }) {
  return <kbd className="help-kbd">{children}</kbd>;
}

export function HelpTable({ children }: { children: ReactNode }) {
  return (
    <div className="help-table-wrap">
      <table className="help-table">{children}</table>
    </div>
  );
}
