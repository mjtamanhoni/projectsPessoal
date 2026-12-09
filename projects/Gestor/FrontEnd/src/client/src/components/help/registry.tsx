import type { ComponentType } from 'react';
import { PontoEletronicoAjuda } from './pages/PontoEletronicoAjuda';
import { PontoMarcacaoAjuda } from './pages/PontoMarcacaoAjuda';
import { PontoDashboardAjuda } from './pages/PontoDashboardAjuda';
import { PontoRelatoriosAjuda } from './pages/PontoRelatoriosAjuda';
import { PontoHorasExcedidasAjuda } from './pages/PontoHorasExcedidasAjuda';
import { PontoExcedenteAjuda } from './pages/PontoExcedenteAjuda';
import { PontoExcedenteRemoverAjuda } from './pages/PontoExcedenteRemoverAjuda';
import { ClientesAjuda } from './pages/ClientesAjuda';
import { ClienteFormAjuda } from './pages/ClienteFormAjuda';
import { ClienteExcluirAjuda } from './pages/ClienteExcluirAjuda';
import { FornecedoresAjuda } from './pages/FornecedoresAjuda';
import { FornecedorFormAjuda } from './pages/FornecedorFormAjuda';
import { FornecedorExcluirAjuda } from './pages/FornecedorExcluirAjuda';
import { UsuariosAjuda } from './pages/UsuariosAjuda';
import { UsuarioFormAjuda } from './pages/UsuarioFormAjuda';
import { UsuarioSenhaAjuda } from './pages/UsuarioSenhaAjuda';
import { UsuarioPinAjuda } from './pages/UsuarioPinAjuda';
import { UsuarioVinculoAjuda } from './pages/UsuarioVinculoAjuda';
import { UsuarioExcluirAjuda } from './pages/UsuarioExcluirAjuda';
import { UsuarioVinculoExcluirAjuda } from './pages/UsuarioVinculoExcluirAjuda';
import { UsuarioCredencialConfirmAjuda } from './pages/UsuarioCredencialConfirmAjuda';
import { MarcasAjuda } from './pages/MarcasAjuda';
import { MarcaFormAjuda } from './pages/MarcaFormAjuda';
import { MarcaExcluirAjuda } from './pages/MarcaExcluirAjuda';
import { BandeirasCartaoAjuda } from './pages/BandeirasCartaoAjuda';
import { BandeiraCartaoFormAjuda } from './pages/BandeiraCartaoFormAjuda';
import { BandeiraCartaoExcluirAjuda } from './pages/BandeiraCartaoExcluirAjuda';
import { FormasPagamentoAjuda } from './pages/FormasPagamentoAjuda';
import { FormaPagamentoFormAjuda } from './pages/FormaPagamentoFormAjuda';
import { FormaPagamentoCondicoesAjuda } from './pages/FormaPagamentoCondicoesAjuda';
import { FormaPagamentoExcluirAjuda } from './pages/FormaPagamentoExcluirAjuda';
import { CondicoesPagamentoAjuda } from './pages/CondicoesPagamentoAjuda';
import { CondicaoPagamentoFormAjuda } from './pages/CondicaoPagamentoFormAjuda';
import { CondicaoPagamentoExcluirAjuda } from './pages/CondicaoPagamentoExcluirAjuda';

export interface HelpEntry {
  title: string;
  Content: ComponentType;
}

export const helpRegistry: Record<string, HelpEntry> = {
  '/ponto-eletronico': {
    title: 'Ponto Eletrônico – Marcações',
    Content: PontoEletronicoAjuda,
  },
  '/ponto-eletronico/dashboard': {
    title: 'Ponto Eletrônico – Dashboard',
    Content: PontoDashboardAjuda,
  },
  '/ponto-eletronico/relatorios': {
    title: 'Ponto Eletrônico · Relatórios',
    Content: PontoRelatoriosAjuda,
  },
  '/ponto-eletronico/horas-excedidas': {
    title: 'Ponto Eletrônico – Horas Excedidas',
    Content: PontoHorasExcedidasAjuda,
  },
  'ponto-eletronico:horas-excedidas': {
    title: 'Horas Excedidas – Lançar/Editar',
    Content: PontoExcedenteAjuda,
  },
  'ponto-eletronico:horas-excedidas-remover': {
    title: 'Horas Excedidas – Remover Ajuste',
    Content: PontoExcedenteRemoverAjuda,
  },
  'ponto-eletronico:marcacao': {
    title: 'Marcação – Inserir/Editar',
    Content: PontoMarcacaoAjuda,
  },

  '/clientes': {
    title: 'Clientes',
    Content: ClientesAjuda,
  },
  'clientes:form': {
    title: 'Cliente – Inserir/Editar',
    Content: ClienteFormAjuda,
  },
  'clientes:excluir': {
    title: 'Cliente – Excluir',
    Content: ClienteExcluirAjuda,
  },

  '/fornecedores': {
    title: 'Fornecedores',
    Content: FornecedoresAjuda,
  },
  'fornecedores:form': {
    title: 'Fornecedor – Inserir/Editar',
    Content: FornecedorFormAjuda,
  },
  'fornecedores:excluir': {
    title: 'Fornecedor – Excluir',
    Content: FornecedorExcluirAjuda,
  },

  '/usuarios': {
    title: 'Usuários',
    Content: UsuariosAjuda,
  },
  'usuarios:form': {
    title: 'Usuário – Inserir/Editar',
    Content: UsuarioFormAjuda,
  },
  'usuarios:senha': {
    title: 'Usuário – Alterar Senha',
    Content: UsuarioSenhaAjuda,
  },
  'usuarios:pin': {
    title: 'Usuário – Alterar PIN',
    Content: UsuarioPinAjuda,
  },
  'usuarios:vinculo': {
    title: 'Usuário – Vincular Formulário',
    Content: UsuarioVinculoAjuda,
  },
  'usuarios:excluir': {
    title: 'Usuário – Excluir',
    Content: UsuarioExcluirAjuda,
  },
  'usuarios:vinculo-excluir': {
    title: 'Usuário – Remover Vínculo',
    Content: UsuarioVinculoExcluirAjuda,
  },
  'usuarios:credencial': {
    title: 'Usuário – Confirmar Redefinição',
    Content: UsuarioCredencialConfirmAjuda,
  },

  '/marcas': {
    title: 'Marcas',
    Content: MarcasAjuda,
  },
  'marcas:form': {
    title: 'Marca – Inserir/Editar',
    Content: MarcaFormAjuda,
  },
  'marcas:excluir': {
    title: 'Marca – Excluir',
    Content: MarcaExcluirAjuda,
  },

  '/bandeiras-cartao': {
    title: 'Bandeiras de Cartão',
    Content: BandeirasCartaoAjuda,
  },
  'bandeiras-cartao:form': {
    title: 'Bandeira de Cartão – Inserir/Editar',
    Content: BandeiraCartaoFormAjuda,
  },
  'bandeiras-cartao:excluir': {
    title: 'Bandeira de Cartão – Excluir',
    Content: BandeiraCartaoExcluirAjuda,
  },

  '/formas-pagamento': {
    title: 'Formas de Pagamento',
    Content: FormasPagamentoAjuda,
  },
  'formas-pagamento:form': {
    title: 'Forma de Pagamento – Inserir/Editar',
    Content: FormaPagamentoFormAjuda,
  },
  'formas-pagamento:condicoes': {
    title: 'Forma de Pagamento – Gerenciar Condições',
    Content: FormaPagamentoCondicoesAjuda,
  },
  'formas-pagamento:excluir': {
    title: 'Forma de Pagamento – Excluir',
    Content: FormaPagamentoExcluirAjuda,
  },

  '/condicoes-pagamento': {
    title: 'Condições de Pagamento',
    Content: CondicoesPagamentoAjuda,
  },
  'condicoes-pagamento:form': {
    title: 'Condição de Pagamento – Inserir/Editar',
    Content: CondicaoPagamentoFormAjuda,
  },
  'condicoes-pagamento:excluir': {
    title: 'Condição de Pagamento – Excluir',
    Content: CondicaoPagamentoExcluirAjuda,
  },
};

export function getHelp(key: string): HelpEntry | undefined {
  return helpRegistry[key];
}

export function hasHelp(key: string): boolean {
  return key in helpRegistry;
}
