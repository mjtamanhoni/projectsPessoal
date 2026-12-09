import {
  AlertTriangle,
  Building2,
  ListChecks,
  Mail,
  MapPin,
  Save,
} from 'lucide-react';
import {
  HelpContent,
  HelpItem,
  HelpNote,
  HelpSection,
} from '@/components/ui/HelpContent';

export function FornecedorFormAjuda() {
  return (
    <HelpContent>
      <HelpSection
        title="Para que serve este popup"
        description="Cadastra um novo fornecedor ou altera um fornecedor existente. Campos com asterisco (*) são obrigatórios."
        icon={<Building2 size={18} />}
      >
        <p>
          O popup abre pelo botão <strong>Novo Fornecedor</strong> ou pela ação <strong>Editar</strong> na
          tabela. No modo de edição, os campos já vêm preenchidos com os dados salvos.
        </p>
        <HelpNote>
          O código do fornecedor é gerado automaticamente pelo sistema. Você não precisa digitá-lo.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Campos do formulário"
        description="O que cada campo pede."
        icon={<ListChecks size={18} />}
      >
        <HelpItem term="Nome *">
          Nome ou razão social do fornecedor. É o nome exibido na lista e nas telas que usam fornecedor.
        </HelpItem>
        <HelpItem term="Telefone">
          Telefone fixo com DDD. A digitação é formatada automaticamente.
        </HelpItem>
        <HelpItem term="Celular">
          Celular com DDD. Também formatado automaticamente.
        </HelpItem>
        <HelpItem term="Endereco">
          Endereço do fornecedor em texto livre. Diferente do cliente, este formulário não consulta CEP.
        </HelpItem>
        <HelpItem term="Email">
          E-mail de contato. Quando informado, precisa ter formato válido.
        </HelpItem>
      </HelpSection>

      <HelpSection
        title="Botões e validações"
        description="Como concluir ou cancelar o cadastro."
        icon={<Save size={18} />}
        tone="neutral"
      >
        <HelpItem term="Salvar">
          Grava o fornecedor. Em um cadastro novo, a lista é recarregada e a mensagem de sucesso aparece. Em
          uma edição, o popup fecha com a confirmação.
        </HelpItem>
        <HelpItem term="Cancelar">
          Fecha o popup sem salvar. Alterações feitas na edição são descartadas.
        </HelpItem>
        <HelpItem term="X (fechar)">
          Fecha como Cancelar. O botão de ajuda (?) no cabeçalho abre esta explicação a qualquer momento.
        </HelpItem>
        <HelpItem term="Validações">
          Se faltar o nome ou o e-mail estiver inválido, o sistema mostra a mensagem em vermelho abaixo do
          campo e não salva até corrigir.
        </HelpItem>
        <HelpNote>
          <AlertTriangle size={14} className="mr-1 inline" />
          Evite duplicar fornecedores. Antes de cadastrar, confira na busca se ele já existe.
        </HelpNote>
      </HelpSection>

      <HelpSection
        title="Contato e endereço"
        description="Resumo dos campos de comunicação e localização."
        icon={<Mail size={18} />}
        tone="accent"
      >
        <HelpItem term="Telefone e celular">
          Entram na busca da listagem, então preenchê-los ajuda a localizar o fornecedor depois.
        </HelpItem>
        <HelpItem term="Endereço">
          Usado como referência do fornecedor. Não há preenchimento automático por CEP nesta tela.
        </HelpItem>
        <MapPin size={14} className="mr-1 inline" />
        <span className="text-sm">
          Dica: mantenha os contatos atualizados para agilizar cotações e pedidos.
        </span>
      </HelpSection>
    </HelpContent>
  );
}
