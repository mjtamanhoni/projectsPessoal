import {
  Building2,
  Image,
  ListChecks,
  MapPin,
  Save,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function EmpresaFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra ou edita os dados de uma empresa."
        icon={<Building2 size={18} />}
      >
        <p>
          O título mostra <strong>Nova Empresa</strong> ou <strong>Editar Empresa</strong>. Os dados aqui
          identificam a empresa no sistema, no login, nos cupons e nos relatórios.
        </p>
      </HelpSection>

      <HelpSection
        title="Campos"
        description="Razão Social é obrigatória; os demais são opcionais."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Razão Social *">
          Nome jurídico da empresa. É o nome principal usado nos relatórios.
        </HelpItem>
        <HelpItem term="Fantasia">
          Nome comercial, usado em telas e documentos quando preenchido.
        </HelpItem>
        <HelpItem term="CNPJ/CPF">
          Documento formatado automaticamente. É usado no login para selecionar a empresa — preencha correto.
        </HelpItem>
        <HelpItem term="Inscrição Estadual/Identidade">
          Inscrição estadual ou identidade, conforme o tipo de empresa.
        </HelpItem>
        <HelpItem term="Regime Tributário">
          Regime da empresa (texto livre).
        </HelpItem>
        <HelpItem term="Endereço">
          Endereço completo da empresa.
        </HelpItem>
        <HelpItem term="Telefone / Celular">
          Formatados automaticamente nos padrões de telefone e celular.
        </HelpItem>
        <HelpItem term="Email">
          E-mail de contato da empresa.
        </HelpItem>
        <HelpItem term="Chave PIX">
          Chave usada em cobranças (CPF, CNPJ, e-mail, telefone ou aleatória).
        </HelpItem>
        <HelpItem term="Empresa de delivery?">
          <strong>Sim</strong> indica que a empresa atua com delivery; <strong>Não</strong> é o padrão.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Logomarca"
        description="Imagem usada no sistema e nos PDFs."
        icon={<Image size={18} />}
      >
        <HelpItem term="Enviar imagem">
          Aceita PNG, JPEG ou WebP. A prévia aparece ao lado do campo.
        </HelpItem>
        <HelpItem term="Remover">
          Remove a logomarca atual ao salvar.
        </HelpItem>
        <HelpNote>
          A imagem é salva com o nome da empresa e usada no sistema e nos relatórios em PDF.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Salvar e próximos passos"
        description="O que fazer depois de cadastrar."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava a empresa. <strong>Cancelar</strong> fecha sem salvar.
        </HelpItem>
        <HelpItem term="Vincular módulos">
          Depois de salvar, use <strong>Vincular Módulos</strong> para liberar as telas da empresa.
        </HelpItem>
        <HelpItem term="Usuários">
          Cadastre os usuários em <strong>Usuários</strong> e vincule o formulário de acesso.
        </HelpItem>
        <HelpNote>
          <MapPin size={14} className="mr-1 inline" />
          As regiões de entrega são configuradas fora deste popup, pela ação “Regiões de entrega”.
        </HelpNote>
      </HelpSection>
    </HelpContent>
  );
}
