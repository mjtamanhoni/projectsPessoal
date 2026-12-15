import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { HelpDialog } from '@/components/help/HelpDialog';

export function BotaoAjudaCadastrosPadrao() {
  const location = useLocation();
  const [aberta, setAberta] = useState(false);

  return (
    <>
      <Button variant="secondary" onClick={() => setAberta(true)} title="Ajuda desta tela">
        <HelpCircle size={18} />
        <span className="hidden sm:inline">Ajuda</span>
      </Button>
      <HelpDialog
        helpKey={aberta ? location.pathname : null}
        onClose={() => setAberta(false)}
      />
    </>
  );
}

export default BotaoAjudaCadastrosPadrao;
