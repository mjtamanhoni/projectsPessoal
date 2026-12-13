import {
  AlertTriangle,
  ListChecks,
  Mail,
  MapPin,
  Save,
  UserPlus,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function ClienteFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra um novo cliente ou altera um cliente existente. Campos com asterisco (*) são obrigatórios."
        icon={<UserPlus size={18} />}
      >
        <p>
          O popup abre pelo botão <strong>Novo Cliente</strong> ou pela ação <strong>Editar</strong> na
          tabela. No modo de edição, os campos já vêm preenchidos com os dados salvos.
        </p>
        <HelpNote>
          O código do cliente é gerado automaticamente pelo sistema. Você não precisa digitá-lo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Dados principais"
        description="Identificação e documentos do cliente."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Nome *">
          Nome do cliente (pessoa física) ou razão social (pessoa jurídica). É o nome mostrado na lista e nos
          relatórios.
        </HelpItem>
        <HelpItem term="CPF/CNPJ *">
          Documento do cliente. A digitação é formatada automaticamente. É usado na busca e pode aparecer em
          documentos.
        </HelpItem>
        <HelpItem term="Telefone">
          Telefone fixo com DDD. Também formatado automaticamente.
        </HelpItem>
        <HelpItem term="Celular">
          Celular com DDD. É um dos campos considerados pela busca da tela.
        </HelpItem>
        <HelpItem term="Email">
          E-mail de contato. Quando informado, precisa ter formato válido (o sistema mostra erro se estiver
          incorreto).
        </HelpItem>
        <HelpItem term="Horas Diárias">
          Jornada diária prevista para o cliente, no formato HH:MM:SS. É opcional e aceita mais de 24 horas
          (ex.: 08:30:00 ou 30:00:00).
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Endereço e CEP"
        description="Preenchimento do endereço. O CEP pode completar os campos sozinho."
        icon={<MapPin size={18} />}
      >
        <HelpItem term="CEP">
          Digite os 8 números. Ao sair do campo, o sistema consulta o CEP e preenche logradouro, bairro,
          cidade e UF automaticamente. Se a consulta falhar, preencha manualmente.
        </HelpItem>
        <HelpItem term="Endereco">
          Logradouro (rua, avenida etc.). Pode ser preenchido pela consulta do CEP.
        </HelpItem>
        <HelpItem term="Número">
          Número do imóvel. Campo curto, ao lado de Bairro.
        </HelpItem>
        <HelpItem term="Complemento">
          Informação adicional (sala, bloco, referência). Texto livre.
        </HelpItem>
        <HelpItem term="Bairro / Cidade / UF">
          Composição do endereço. A UF é escolhida em uma lista de estados.
        </HelpItem>
        <HelpNote>
          O campo Endereço da tabela é montado juntando logradouro, número, bairro, cidade e UF. Mantenha esses
          campos consistentes.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou cancelar o cadastro."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava o cliente. Em um cadastro novo, a lista é recarregada e a mensagem de sucesso aparece. Em uma
          edição, o popup fecha com a confirmação.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem salvar. Alterações feitas na edição são descartadas.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Fecha como Cancelar. O botão de ajuda (?) no cabeçalho abre esta explicação a qualquer momento.
        </HelpItem>
        <HelpItem term="Validações">
          Se faltar um campo obrigatório ou o e-mail estiver inválido, o sistema mostra a mensagem em vermelho
          abaixo do campo e não salva até corrigir.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Confira o CPF/CNPJ e o nome antes de salvar: esses dados costumam ser usados em documentos e não
          devem ficar duplicados.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Contato"
        description="Resumo dos campos de comunicação."
        icon={<Mail size={18} />}
        tone="accent"
      >
        <p>
          Telefone, celular e e-mail são opcionais, mas ajudam no contato. O celular e o e-mail participam da
          busca da listagem, então preenchê-los facilita localizar o cliente depois.
        </p>
      </HelpSection>
    </HelpContent>
  );
}
