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
import { SettingsAjuda } from './pages/SettingsAjuda';
import { SettingsLimparAjuda } from './pages/SettingsLimparAjuda';
import { LancamentosAutomaticosAjuda } from './pages/LancamentosAutomaticosAjuda';
import { LancamentoAutomaticoConfigFormAjuda } from './pages/LancamentoAutomaticoConfigFormAjuda';
import { LancamentoAutomaticoConfigExcluirAjuda } from './pages/LancamentoAutomaticoConfigExcluirAjuda';
import { PermissoesFormularioAjuda } from './pages/PermissoesFormularioAjuda';
import { PermissoesFormularioGerenciarAjuda } from './pages/PermissoesFormularioGerenciarAjuda';
import { UsuarioFormulariosAjuda } from './pages/UsuarioFormulariosAjuda';
import { UsuarioFormularioFormAjuda } from './pages/UsuarioFormularioFormAjuda';
import { UsuarioFormularioExcluirAjuda } from './pages/UsuarioFormularioExcluirAjuda';
import { ModulosAjuda } from './pages/ModulosAjuda';
import { ModuloFormAjuda } from './pages/ModuloFormAjuda';
import { ModuloVincularFormulariosAjuda } from './pages/ModuloVincularFormulariosAjuda';
import { ModuloExcluirAjuda } from './pages/ModuloExcluirAjuda';
import { FormulariosAjuda } from './pages/FormulariosAjuda';
import { FormularioFormAjuda } from './pages/FormularioFormAjuda';
import { FormularioExcluirAjuda } from './pages/FormularioExcluirAjuda';
import { ModuloFormulariosAjuda } from './pages/ModuloFormulariosAjuda';
import { ModuloFormulariosGerenciarAjuda } from './pages/ModuloFormulariosGerenciarAjuda';
import { ModuloFormularioExcluirAjuda } from './pages/ModuloFormularioExcluirAjuda';
import { EmpresasAjuda } from './pages/EmpresasAjuda';
import { EmpresaFormAjuda } from './pages/EmpresaFormAjuda';
import { EmpresaVincularModulosAjuda } from './pages/EmpresaVincularModulosAjuda';
import { EmpresaTokenAjuda } from './pages/EmpresaTokenAjuda';
import { EmpresaRegioesAjuda } from './pages/EmpresaRegioesAjuda';
import { EmpresaExcluirAjuda } from './pages/EmpresaExcluirAjuda';
import { RelatorioFormulariosAjuda } from './pages/RelatorioFormulariosAjuda';
import { RelatorioFormulariosVisualizarAjuda } from './pages/RelatorioFormulariosVisualizarAjuda';
import { EmpresaModulosAjuda } from './pages/EmpresaModulosAjuda';
import { EmpresaModuloGerenciarAjuda } from './pages/EmpresaModuloGerenciarAjuda';
import { EmpresaModuloExcluirAjuda } from './pages/EmpresaModuloExcluirAjuda';
import { RelatorioUsuariosAjuda } from './pages/RelatorioUsuariosAjuda';
import { RelatorioClientesAjuda } from './pages/RelatorioClientesAjuda';
import { RelatorioFornecedoresAjuda } from './pages/RelatorioFornecedoresAjuda';
import { RelatorioCategoriasAjuda } from './pages/RelatorioCategoriasAjuda';
import { RelatorioCadastroVisualizarAjuda } from './pages/RelatorioCadastroVisualizarAjuda';
import { RelatorioIAAjuda } from './pages/RelatorioIAAjuda';
import { ContasReceberAjuda } from './pages/ContasReceberAjuda';
import { ContaReceberFormAjuda } from './pages/ContaReceberFormAjuda';
import { ContaReceberBaixaAjuda } from './pages/ContaReceberBaixaAjuda';
import { ContaReceberRevisaoAjuda } from './pages/ContaReceberRevisaoAjuda';
import { ContaReceberExcluirAjuda } from './pages/ContaReceberExcluirAjuda';
import { ContaReceberEstornarAjuda } from './pages/ContaReceberEstornarAjuda';
import { ContasPagarAjuda } from './pages/ContasPagarAjuda';
import { ContaPagarFormAjuda } from './pages/ContaPagarFormAjuda';
import { ContaPagarBaixaAjuda } from './pages/ContaPagarBaixaAjuda';
import { ContaPagarRevisaoAjuda } from './pages/ContaPagarRevisaoAjuda';
import { ContaPagarExcluirAjuda } from './pages/ContaPagarExcluirAjuda';
import { ContaPagarEstornarAjuda } from './pages/ContaPagarEstornarAjuda';
import { CategoriasAjuda } from './pages/CategoriasAjuda';
import { CategoriaFormAjuda } from './pages/CategoriaFormAjuda';
import { CategoriaExcluirAjuda } from './pages/CategoriaExcluirAjuda';
import { RelatorioFinanceiroAjuda } from './pages/RelatorioFinanceiroAjuda';
import { DashboardAjuda } from './pages/DashboardAjuda';
import { TitulosPagarAjuda } from './pages/TitulosPagarAjuda';
import { TituloPagarFormAjuda } from './pages/TituloPagarFormAjuda';
import { PagamentoTituloFormAjuda } from './pages/PagamentoTituloFormAjuda';
import { TituloPagarExcluirAjuda } from './pages/TituloPagarExcluirAjuda';
import { PagamentoTituloExcluirAjuda } from './pages/PagamentoTituloExcluirAjuda';
import { HorasDashboardAjuda } from './pages/HorasDashboardAjuda';
import { HorasDashboardSimulacaoAjuda } from './pages/HorasDashboardSimulacaoAjuda';
import { ServicosAjuda } from './pages/ServicosAjuda';
import { ServicoFormAjuda } from './pages/ServicoFormAjuda';
import { ServicoExcluirAjuda } from './pages/ServicoExcluirAjuda';
import { HorasTrabalhadasAjuda } from './pages/HorasTrabalhadasAjuda';
import { HoraTrabalhadaFormAjuda } from './pages/HoraTrabalhadaFormAjuda';
import { HoraTrabalhadaExcluirAjuda } from './pages/HoraTrabalhadaExcluirAjuda';
import { HoraTrabalhadaPdfAjuda } from './pages/HoraTrabalhadaPdfAjuda';
import { AbatimentosAjuda } from './pages/AbatimentosAjuda';
import { HoraAbatidaFormAjuda } from './pages/HoraAbatidaFormAjuda';
import { HoraAbatidaExcluirAjuda } from './pages/HoraAbatidaExcluirAjuda';
import { HorasExcedidasAjuda } from './pages/HorasExcedidasAjuda';
import { HoraExcedidaAjusteAjuda } from './pages/HoraExcedidaAjusteAjuda';
import { HoraExcedidaRemoverAjuda } from './pages/HoraExcedidaRemoverAjuda';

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

  '/settings': {
    title: 'Configurações',
    Content: SettingsAjuda,
  },
  'settings:limpar': {
    title: 'Configurações – Limpar Dados',
    Content: SettingsLimparAjuda,
  },

  '/lancamento-automatico-config': {
    title: 'Lançamentos Automáticos',
    Content: LancamentosAutomaticosAjuda,
  },
  'lancamento-automatico-config:form': {
    title: 'Lançamento Automático – Inserir/Editar',
    Content: LancamentoAutomaticoConfigFormAjuda,
  },
  'lancamento-automatico-config:excluir': {
    title: 'Lançamento Automático – Excluir',
    Content: LancamentoAutomaticoConfigExcluirAjuda,
  },

  '/permissoes-formulario': {
    title: 'Permissões por Formulário',
    Content: PermissoesFormularioAjuda,
  },
  'permissoes-formulario:gerenciar': {
    title: 'Permissões – Gerenciar',
    Content: PermissoesFormularioGerenciarAjuda,
  },

  '/usuario-formularios': {
    title: 'Usuário x Formulário',
    Content: UsuarioFormulariosAjuda,
  },
  'usuario-formularios:form': {
    title: 'Usuário x Formulário – Inserir/Editar',
    Content: UsuarioFormularioFormAjuda,
  },
  'usuario-formularios:excluir': {
    title: 'Usuário x Formulário – Excluir',
    Content: UsuarioFormularioExcluirAjuda,
  },

  '/modulos': {
    title: 'Módulos',
    Content: ModulosAjuda,
  },
  'modulos:form': {
    title: 'Módulo – Inserir/Editar',
    Content: ModuloFormAjuda,
  },
  'modulos:vincular': {
    title: 'Módulo – Vincular Formulários',
    Content: ModuloVincularFormulariosAjuda,
  },
  'modulos:excluir': {
    title: 'Módulo – Excluir',
    Content: ModuloExcluirAjuda,
  },

  '/formularios': {
    title: 'Formulários',
    Content: FormulariosAjuda,
  },
  'formularios:form': {
    title: 'Formulário – Inserir/Editar',
    Content: FormularioFormAjuda,
  },
  'formularios:excluir': {
    title: 'Formulário – Excluir',
    Content: FormularioExcluirAjuda,
  },

  '/modulo-formularios': {
    title: 'Módulo x Formulário',
    Content: ModuloFormulariosAjuda,
  },
  'modulo-formularios:gerenciar': {
    title: 'Módulo x Formulário – Gerenciar',
    Content: ModuloFormulariosGerenciarAjuda,
  },
  'modulo-formularios:excluir': {
    title: 'Módulo x Formulário – Excluir',
    Content: ModuloFormularioExcluirAjuda,
  },

  '/empresas': {
    title: 'Empresas',
    Content: EmpresasAjuda,
  },
  'empresas:form': {
    title: 'Empresa – Inserir/Editar',
    Content: EmpresaFormAjuda,
  },
  'empresas:vincular': {
    title: 'Empresa – Vincular Módulos',
    Content: EmpresaVincularModulosAjuda,
  },
  'empresas:token': {
    title: 'Empresa – Token de Primeiro Acesso',
    Content: EmpresaTokenAjuda,
  },
  'empresas:regioes': {
    title: 'Empresa – Regiões de Entrega',
    Content: EmpresaRegioesAjuda,
  },
  'empresas:excluir': {
    title: 'Empresa – Excluir',
    Content: EmpresaExcluirAjuda,
  },

  '/relatorios/cadastros/formularios': {
    title: 'Relação de Formulários',
    Content: RelatorioFormulariosAjuda,
  },
  'relatorio-formularios:visualizar': {
    title: 'Relação de Formulários – Visualizar',
    Content: RelatorioFormulariosVisualizarAjuda,
  },

  '/empresa-modulos': {
    title: 'Empresa x Módulo',
    Content: EmpresaModulosAjuda,
  },
  'empresa-modulos:gerenciar': {
    title: 'Empresa x Módulo – Gerenciar Vínculos',
    Content: EmpresaModuloGerenciarAjuda,
  },
  'empresa-modulos:excluir': {
    title: 'Empresa x Módulo – Excluir',
    Content: EmpresaModuloExcluirAjuda,
  },

  '/relatorios/cadastros/usuarios': {
    title: 'Relação de Usuários',
    Content: RelatorioUsuariosAjuda,
  },
  'relatorio-usuarios:visualizar': {
    title: 'Relação de Usuários – Visualizar',
    Content: RelatorioCadastroVisualizarAjuda,
  },

  '/relatorios/cadastros/clientes': {
    title: 'Relação de Clientes',
    Content: RelatorioClientesAjuda,
  },
  'relatorio-clientes:visualizar': {
    title: 'Relação de Clientes – Visualizar',
    Content: RelatorioCadastroVisualizarAjuda,
  },

  '/relatorios/cadastros/fornecedores': {
    title: 'Relação de Fornecedores',
    Content: RelatorioFornecedoresAjuda,
  },
  'relatorio-fornecedores:visualizar': {
    title: 'Relação de Fornecedores – Visualizar',
    Content: RelatorioCadastroVisualizarAjuda,
  },

  '/relatorios/cadastros/categorias': {
    title: 'Relação de Categorias',
    Content: RelatorioCategoriasAjuda,
  },
  'relatorio-categorias:visualizar': {
    title: 'Relação de Categorias – Visualizar',
    Content: RelatorioCadastroVisualizarAjuda,
  },

  '/relatorio-ia': {
    title: 'Relatório IA',
    Content: RelatorioIAAjuda,
  },

  '/dashboard': {
    title: 'Dashboard',
    Content: DashboardAjuda,
  },

  '/contas-receber': {
    title: 'Contas a Receber',
    Content: ContasReceberAjuda,
  },
  'contas-receber:form': {
    title: 'Conta a Receber – Inserir/Editar',
    Content: ContaReceberFormAjuda,
  },
  'contas-receber:baixar': {
    title: 'Conta a Receber – Baixar',
    Content: ContaReceberBaixaAjuda,
  },
  'contas-receber:revisao': {
    title: 'Conta a Receber – Revisão de Valor',
    Content: ContaReceberRevisaoAjuda,
  },
  'contas-receber:excluir': {
    title: 'Conta a Receber – Excluir',
    Content: ContaReceberExcluirAjuda,
  },
  'contas-receber:estornar': {
    title: 'Conta a Receber – Estornar Recebimento',
    Content: ContaReceberEstornarAjuda,
  },

  '/contas-pagar': {
    title: 'Contas a Pagar',
    Content: ContasPagarAjuda,
  },
  'contas-pagar:form': {
    title: 'Conta a Pagar – Inserir/Editar',
    Content: ContaPagarFormAjuda,
  },
  'contas-pagar:baixar': {
    title: 'Conta a Pagar – Baixar',
    Content: ContaPagarBaixaAjuda,
  },
  'contas-pagar:revisao': {
    title: 'Conta a Pagar – Revisão de Valor',
    Content: ContaPagarRevisaoAjuda,
  },
  'contas-pagar:excluir': {
    title: 'Conta a Pagar – Excluir',
    Content: ContaPagarExcluirAjuda,
  },
  'contas-pagar:estornar': {
    title: 'Conta a Pagar – Estornar Pagamento',
    Content: ContaPagarEstornarAjuda,
  },

  '/categorias': {
    title: 'Categorias',
    Content: CategoriasAjuda,
  },
  'categorias:form': {
    title: 'Categoria – Inserir/Editar',
    Content: CategoriaFormAjuda,
  },
  'categorias:excluir': {
    title: 'Categoria – Excluir',
    Content: CategoriaExcluirAjuda,
  },

  '/relatorios/financeiro': {
    title: 'Relatório Financeiro',
    Content: RelatorioFinanceiroAjuda,
  },
  'relatorio-financeiro:visualizar': {
    title: 'Relatório Financeiro – Visualizar',
    Content: RelatorioCadastroVisualizarAjuda,
  },

  '/titulos-pagar': {
    title: 'Títulos a Pagar',
    Content: TitulosPagarAjuda,
  },
  'titulos-pagar:form': {
    title: 'Título a Pagar – Inserir/Editar',
    Content: TituloPagarFormAjuda,
  },
  'titulos-pagar:pagamento': {
    title: 'Título a Pagar – Informar Pagamento',
    Content: PagamentoTituloFormAjuda,
  },
  'titulos-pagar:excluir': {
    title: 'Título a Pagar – Excluir',
    Content: TituloPagarExcluirAjuda,
  },
  'titulos-pagar:pagamento-excluir': {
    title: 'Título a Pagar – Excluir Pagamento',
    Content: PagamentoTituloExcluirAjuda,
  },

  '/horas-dashboard': {
    title: 'Dashboard Horas',
    Content: HorasDashboardAjuda,
  },
  'horas-dashboard:simulacao': {
    title: 'Dashboard Horas – Simulação de Projeção',
    Content: HorasDashboardSimulacaoAjuda,
  },

  '/servicos': {
    title: 'Serviços',
    Content: ServicosAjuda,
  },
  'servicos:form': {
    title: 'Serviço – Inserir/Editar',
    Content: ServicoFormAjuda,
  },
  'servicos:excluir': {
    title: 'Serviço – Excluir',
    Content: ServicoExcluirAjuda,
  },

  '/horas-trabalhadas': {
    title: 'Horas Trabalhadas',
    Content: HorasTrabalhadasAjuda,
  },
  'horas-trabalhadas:form': {
    title: 'Hora Trabalhada – Inserir/Editar',
    Content: HoraTrabalhadaFormAjuda,
  },
  'horas-trabalhadas:excluir': {
    title: 'Hora Trabalhada – Excluir',
    Content: HoraTrabalhadaExcluirAjuda,
  },
  'horas-trabalhadas:pdf': {
    title: 'Horas Trabalhadas – Visualizar Relatório',
    Content: HoraTrabalhadaPdfAjuda,
  },

  '/abatimentos': {
    title: 'Abatimentos de Horas',
    Content: AbatimentosAjuda,
  },
  'abatimentos:form': {
    title: 'Abatimento – Inserir/Editar',
    Content: HoraAbatidaFormAjuda,
  },
  'abatimentos:excluir': {
    title: 'Abatimento – Excluir',
    Content: HoraAbatidaExcluirAjuda,
  },

  '/excedidas': {
    title: 'Horas Excedidas Acumuladas',
    Content: HorasExcedidasAjuda,
  },
  'excedidas:ajuste': {
    title: 'Horas Excedidas – Lançar/Editar Ajuste',
    Content: HoraExcedidaAjusteAjuda,
  },
  'excedidas:remover': {
    title: 'Horas Excedidas – Remover Ajuste',
    Content: HoraExcedidaRemoverAjuda,
  },
};

export function getHelp(key: string): HelpEntry | undefined {
  return helpRegistry[key];
}

export function hasHelp(key: string): boolean {
  return key in helpRegistry;
}
