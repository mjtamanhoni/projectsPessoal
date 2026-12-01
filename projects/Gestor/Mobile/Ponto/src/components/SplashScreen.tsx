import { useCallback, useEffect, useState } from 'react';
import { ClockIcon } from './Icons';

interface Props {
  onFinalizar: () => void;
}

export function SplashScreen({ onFinalizar }: Props) {
  const [saindo, setSaindo] = useState(false);

  const finalizar = useCallback(() => {
    setSaindo(true);
    window.setTimeout(onFinalizar, 420);
  }, [onFinalizar]);

  useEffect(() => {
    const timer = window.setTimeout(finalizar, 2600);
    return () => window.clearTimeout(timer);
  }, [finalizar]);

  return (
    <div className={`splash${saindo ? ' splash-out' : ''}`}>
      <div className="splash-shade" />

      <div className="splash-fallback">
        <div className="splash-glow" />
        <div className="splash-brand-mark splash-logo-fallback">
          <ClockIcon size={42} />
        </div>
        <h1>Ponto Eletrônico</h1>
        <p>Registre sua jornada com foto e localização.</p>
        <div className="splash-dots" aria-label="Carregando">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="splash-brand">
        <span className="splash-brand-mark">
          <ClockIcon size={18} />
        </span>
        <span>Ponto Eletrônico</span>
      </div>

      <button type="button" className="splash-skip" onClick={finalizar}>
        Pular
      </button>
    </div>
  );
}
