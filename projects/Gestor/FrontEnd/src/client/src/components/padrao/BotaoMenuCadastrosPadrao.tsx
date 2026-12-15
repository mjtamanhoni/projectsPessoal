import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export function BotaoMenuCadastrosPadrao() {
  const navigate = useNavigate();

  return (
    <Button
      variant="secondary"
      onClick={() => navigate('/settings?tab=padrao')}
      title="Voltar ao menu de Cadastros Padrões"
    >
      <ArrowLeft size={18} />
      <span className="hidden sm:inline">Menu de Cadastros Padrões</span>
      <span className="sm:hidden">Menu</span>
    </Button>
  );
}

export default BotaoMenuCadastrosPadrao;
