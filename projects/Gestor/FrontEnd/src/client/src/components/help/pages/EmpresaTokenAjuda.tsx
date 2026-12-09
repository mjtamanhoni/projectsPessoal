import { AlertTriangle, Copy, KeyRound, ShieldCheck } from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EmpresaTokenAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Mostra o token de primeiro acesso de uma empresa."
        icon={<KeyRound size={18} />}
      >
        <p>
          O token serve para o primeiro acesso ao sistema. Ele vale por <strong>7 dias</strong>, só pode ser
          usado <strong>uma vez</strong> e é exibido apenas na geração — depois disso não aparece novamente.
        </p>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Copie e envie o token agora. Por segurança, ele não será mostrado de novo. Se perder, gere outro.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Empresa nova x empresa já cadastrada"
        description="O primeiro acesso muda conforme o caso."
        icon={<ShieldCheck size={18} />}
      >
        <HelpItem term="Empresa nova">
          O primeiro acesso cria o usuário administrador da empresa.
        </HelpItem>
        <HelpItem term="Empresa já cadastrada">
          No primeiro acesso, informe o e-mail e a senha atuais de um usuário existente. O token é vinculado a
          ele, sem duplicar o cadastro.
        </HelpItem>
        <HelpItem term="Expiração">
          A data e a hora de expiração aparecem abaixo do token.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões"
        description="O que cada controle faz."
        icon={<Copy size={18} />}
        tone="neutral"
      >
        <HelpItem term="Copiar token">
          Copia o token para a área de transferência. Se a cópia automática falhar, selecione e copie
          manualmente.
        </HelpItem>
        <HelpItem term="Fechar">
          Fecha o popup. O token continua válido até expirar ou ser revogado.
        </HelpItem>
        <HelpItem term="Revogar token">
          Fica no menu de ações da empresa e cancela os tokens gerados. Use se o token vazou ou não é mais
          necessário.
        </HelpItem>
      </HelpSection>
    </HelpContent>
  );
}
