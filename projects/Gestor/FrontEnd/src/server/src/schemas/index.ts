import { z } from 'zod';

import { validarDocumento } from '../utils/documento';

export const clienteBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(200),
  cpf_cnpj: z.string().max(18).optional().or(z.literal('')),
  cnpj_cpf: z.string().max(18).optional().or(z.literal('')),
  telefone: z.string().max(20).optional().or(z.literal('')),
  celular: z.string().max(20).optional().or(z.literal('')),
  nr: z.string().max(10).optional().or(z.literal('')),
  complemento: z.string().max(500).optional().or(z.literal('')),
  bairro: z.string().max(100).optional().or(z.literal('')),
  cidade: z.string().max(100).optional().or(z.literal('')),
  uf: z.string().max(2).optional().or(z.literal('')),
  cep: z.string().max(9).optional().or(z.literal('')),
  endereco: z.string().max(300).optional().or(z.literal('')),
  email: z.string().email('Email invalido').max(200).optional().or(z.literal('')),
  horas_diarias: z
    .union([
      z.string().max(20).regex(/^\d{1,4}:\d{2}:\d{2}$/, 'Informe as horas no formato HH:MM:SS'),
      z.literal(''),
      z.null(),
    ])
    .optional()
    .refine((v) => {
      if (!v) return true;
      const [, m, s] = v.split(':').map(Number);
      return m < 60 && s < 60;
    }, 'Minutos e segundos devem ser menores que 60'),
  status: z.number().int().min(0).max(1).optional(),
}).refine(
  (data) => validarDocumento(data.cpf_cnpj || data.cnpj_cpf || ''),
  { message: 'CPF/CNPJ invalido' },
);

export const fornecedorBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(200),
  telefone: z.string().max(20).optional().or(z.literal('')),
  celular: z.string().max(20).optional().or(z.literal('')),
  endereco: z.string().max(300).optional().or(z.literal('')),
  email: z.string().email('Email invalido').max(200).optional().or(z.literal('')),
});

export const categoriaBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(200),
  descricao: z.string().max(500).optional().or(z.literal('')),
  ativo: z.boolean().optional(),
});

export const categoriaSaveSchema = z.union([
  categoriaBodySchema,
  categoriaBodySchema.array(),
]);

export const contaPagarBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  descricao: z.string().min(1, 'Descricao e obrigatoria').max(300),
  valor: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Valor deve ser maior que zero'),
  dataVencimento: z.string().min(1, 'Data e obrigatoria'),
  fornecedorId: z.number().int().positive('Fornecedor e obrigatorio'),
  idCategoria: z.number().int().positive().nullable().optional(),
  pago: z.boolean().optional(),
  dataPagamento: z.string().optional(),
  valorBaixa: z.number().optional(),
  desconto: z.number().optional(),
  acrescimo: z.number().optional(),
  lancamentoOrigemId: z.number().int().positive().nullable().optional(),
});

export const contaReceberBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  descricao: z.string().min(1, 'Descricao e obrigatoria').max(300),
  valor: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Valor deve ser maior que zero'),
  dataVencimento: z.string().min(1, 'Data e obrigatoria'),
  clienteId: z.number().int().positive('Cliente e obrigatorio'),
  idCategoria: z.number().int().positive().nullable().optional(),
  recebido: z.boolean().optional(),
  dataRecebimento: z.string().optional(),
  valorBaixa: z.number().optional(),
  desconto: z.number().optional(),
  acrescimo: z.number().optional(),
  lancamentoOrigemId: z.number().int().positive().nullable().optional(),
  lancamento_origem: z.number().int().min(0).default(0).optional(),
});

export const usuarioBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(100),
  email: z.string().email('Email invalido').max(100).optional().or(z.literal('')),
  senha: z.string().min(4, 'Senha deve ter pelo menos 4 caracteres').max(100).optional().or(z.literal('')),
  pin: z.string().length(4, 'PIN deve ter exatamente 4 digitos').optional().or(z.literal('')),
  empresa_id: z.number().int().positive().optional(),
});

export const usuarioSenhaBodySchema = z.object({
  id: z.number().int().positive(),
  senhaAtual: z.string().min(1, 'Senha atual e obrigatoria').max(100),
  novaSenha: z.string().min(4, 'Senha deve ter pelo menos 4 caracteres').max(100),
  empresa_id: z.number().int().positive().optional(),
});

export const usuarioPinBodySchema = z.object({
  id: z.number().int().positive(),
  novoPin: z.string().length(4, 'PIN deve ter exatamente 4 digitos'),
  empresa_id: z.number().int().positive().optional(),
});

export const perfilBodySchema = z.object({
  nome: z.string().min(1, 'Nome e obrigatorio').max(100).optional(),
  email: z.string().email('Email invalido').max(100).optional().or(z.literal('')),
  senhaAtual: z.string().max(100).optional().or(z.literal('')),
  novaSenha: z.string().min(4, 'Senha deve ter pelo menos 4 caracteres').max(100).optional().or(z.literal('')),
  novoPin: z.string().length(4, 'PIN deve ter exatamente 4 digitos').optional().or(z.literal('')),
});

export const perfilAvatarBodySchema = z.object({
  avatar: z.string().max(3_000_000).optional().or(z.literal('')),
});

export const formularioBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(100),
  descricao: z.string().max(300).optional().or(z.literal('')),
});

export const usuarioFormularioBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  usuarioId: z.number().int().positive('Usuario e obrigatorio'),
  formularioId: z.number().int().positive('Formulario e obrigatorio'),
});

export const horaTrabalhadaBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  usuarioId: z.number().int().positive().nullable().optional(),
  clienteId: z.number().int().positive().nullable().optional(),
  servicoId: z.number().int().positive().nullable().optional(),
  valorHora: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Valor da hora deve ser maior que zero'),
  dataServico: z.string().min(1, 'Data e obrigatoria'),
  horaInicio: z.string().min(1, 'Hora inicio e obrigatoria'),
  horaTermino: z.string().min(1, 'Hora termino e obrigatoria'),
  quantidadeHoras: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).optional(),
  totalHoras: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).optional(),
  observacoes: z.string().max(500).optional(),
}).refine(
  (data) => {
    if (!data.horaInicio || !data.horaTermino) return true;
    const [hI, mI] = data.horaInicio.split(':').map(Number);
    const [hT, mT] = data.horaTermino.split(':').map(Number);
    const inicio = hI * 60 + mI;
    const termino = hT * 60 + mT;
    return termino > inicio || termino < inicio;
  },
  { message: 'Hora termino deve ser diferente da hora inicio', path: ['horaTermino'] }
);

export const servicoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(100),
  valorHora: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Valor da hora deve ser maior que zero'),
  horasMinimas: z.string().min(1, 'Horas minimas e obrigatoria'),
});

export const horaAbatidaBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  usuarioId: z.number().int().positive('Usuario e obrigatorio'),
  clienteId: z.number().int().positive('Cliente e obrigatorio'),
  servicoId: z.number().int().positive('Servico e obrigatorio'),
  dataAbatimento: z.string().min(1, 'Data e obrigatoria'),
  valor: z.union([z.number(), z.string().transform((s) => parseFloat(s.replace(',', '.')))]).refine((v) => v > 0, 'Valor deve ser maior que zero'),
  valorHora: z.union([z.number(), z.string().transform((s) => parseFloat(s.replace(',', '.')))]).refine((v) => v > 0, 'Valor da hora deve ser maior que zero'),
  quantidadeHoras: z.union([z.number(), z.string().transform((s) => parseFloat(s.replace(',', '.')))]).refine((v) => v > 0, 'Quantidade de horas deve ser maior que zero'),
  observacoes: z.string().max(500).optional(),
});

export const pontoLancamentoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  usuarioId: z.number().int().positive('Usuario e obrigatorio'),
  clienteId: z.number().int().positive('Cliente e obrigatorio'),
  servicoId: z.number().int().positive('Servico e obrigatorio'),
  dataServico: z.string().min(1, 'Data e obrigatoria'),
  horaLancamento: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/, 'Hora invalida'),
  tipoLancamento: z.enum(['E', 'S']),
  valorHora: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).optional(),
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
  foto: z.string().max(300000).optional().nullable(),
  observacoes: z.string().max(500).optional(),
});

export const pontoExcedenteBodySchema = z.object({
  usuarioId: z.number().int().positive('Usuario e obrigatorio'),
  clienteId: z.number().int().positive('Cliente e obrigatorio'),
  servicoId: z.number().int().positive('Servico e obrigatorio'),
  ano: z.number().int().min(2000).max(2100),
  mes: z.number().int().min(1).max(12),
  horasExcedidasManual: z.number().min(0),
  observacoes: z.string().max(500).optional(),
});

export const horaExcedidaAjusteBodySchema = z.object({
  usuarioId: z.number().int().positive('Usuario e obrigatorio'),
  clienteId: z.number().int().positive('Cliente e obrigatorio'),
  servicoId: z.number().int().positive('Servico e obrigatorio'),
  ano: z.number().int().min(2000).max(2100),
  mes: z.number().int().min(1).max(12),
  ajusteHoras: z.number(),
  observacoes: z.string().max(500).optional(),
});

export const insumoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(200),
  unidade_medida: z.string().min(1, 'Unidade de medida e obrigatoria').max(20),
  custo_medio: z.number().optional(),
  ativo: z.boolean().optional(),
  id_fornecedor: z.union([z.number().int().positive(), z.null()]).optional(),
  id_marca: z.union([z.number().int().positive(), z.null()]).optional(),
});

const compraInsumoItemSchema = z.object({
  insumo_id: z.number().int().positive('Insumo e obrigatorio'),
  quantidade: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Quantidade deve ser maior que zero'),
  valor_unitario: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Valor unitario deve ser maior que zero'),
  valor_total: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Valor total deve ser maior que zero'),
});

export const compraInsumoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  fornecedor_id: z.number().int().positive().optional(),
  valor_total: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).optional(),
  data_compra: z.string().min(1, 'Data e obrigatoria'),
  observacao: z.string().max(500).optional(),
  categoria_pagar_id: z.number().int().positive().optional(),
  pago: z.boolean().optional(),
  itens: z.array(compraInsumoItemSchema).min(1, 'Adicione ao menos um item'),
});

export const produtoFabricadoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(200),
  descricao: z.string().max(500).optional(),
  rendimento: z.number().optional(),
  unidade_medida: z.string().max(20).optional(),
  custo_unitario: z.number().optional(),
  margem_lucro: z.number().optional(),
  valor_venda_sugerido: z.number().optional(),
  preco: z.number().optional(),
  foto: z.string().optional(),
  ativo: z.boolean().optional(),
});

export const receitaIngredienteBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  produto_fabricado_id: z.number().int().positive('Produto e obrigatorio'),
  insumo_id: z.number().int().positive('Insumo e obrigatorio'),
  quantidade: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Quantidade deve ser maior que zero'),
});

export const custoAdicionalTipoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(200),
  ativo: z.boolean().optional(),
});

export const adicionalBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(200),
  descricao: z.string().max(500).optional(),
  preco: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v >= 0, 'Preco nao pode ser negativo'),
  ativo: z.boolean().optional(),
});

const produtoAdicionalItemSchema = z.object({
  produto_fabricado_id: z.number().int().positive('Produto e obrigatorio'),
  adicional_id: z.number().int().positive('Adicional e obrigatorio'),
});

export const produtoAdicionalBodySchema = z.union([
  produtoAdicionalItemSchema,
  z.object({
    produto_fabricado_id: z.number().int().positive('Produto e obrigatorio'),
    adicionais: z.array(z.number().int().positive()).optional(),
  }),
]);

const adicionalClassificacaoItemSchema = z.object({
  adicional_id: z.number().int().positive('Adicional e obrigatorio'),
  produto_classificacao_id: z.number().int().positive('Classificacao e obrigatoria'),
});

export const adicionalClassificacaoBodySchema = z.union([
  adicionalClassificacaoItemSchema,
  z.object({
    adicional_id: z.number().int().positive('Adicional e obrigatorio'),
    classificacoes: z.array(z.number().int().positive()).optional(),
  }),
]);

const produtoVendaItemSchema = z.object({
  nome: z.string().min(1, 'Nome e obrigatorio').max(200),
  pode_remover: z.boolean().optional(),
  pode_adicionar: z.boolean().optional(),
  adicional_id: z.number().int().positive().nullable().optional(),
  ordem: z.union([z.number(), z.string().transform((s) => parseInt(s, 10))]).optional(),
});

export const produtoVendaBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(200),
  descricao: z.string().max(500).optional(),
  preco: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v >= 0, 'Preco nao pode ser negativo'),
  marca_id: z.union([z.number().int().positive(), z.null()]).optional(),
  produto_fabricado_id: z.union([z.number().int().positive(), z.null()]).optional(),
  produto_classificacao_id: z.union([z.number().int().positive(), z.null()]).optional(),
  foto: z.string().max(500).optional(),
  ativo: z.boolean().optional(),
});

export const produtoVendaItemBodySchema = produtoVendaItemSchema.extend({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  produto_venda_id: z.number().int().positive('Produto de venda e obrigatorio'),
});

export const fabricacaoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  produto_fabricado_id: z.number().int().positive('Produto e obrigatorio'),
  quantidade_produzida: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Quantidade produzida deve ser maior que zero'),
  data_fabricacao: z.string().min(1, 'Data e obrigatoria'),
  observacao: z.string().max(500).optional(),
});

const adicionalPedidoItemSchema = z.object({
  adicional_id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(200),
  quantidade: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Quantidade deve ser maior que zero'),
  valor_unitario: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v >= 0, 'Valor unitario nao pode ser negativo'),
  valor_total: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).optional(),
});

const itemRemovidoSchema = z.union([
  z.string(),
  z.object({ nome: z.string(), produto_venda_item_id: z.number().int().positive().optional() }),
]);

const vendaProdutoItemSchema = z
  .object({
    produto_fabricado_id: z.number().int().positive('Produto e obrigatorio').optional(),
    produto_venda_id: z.number().int().positive('Produto de venda e obrigatorio').optional(),
    quantidade: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Quantidade deve ser maior que zero'),
    valor_unitario: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Valor unitario deve ser maior que zero'),
    valor_total: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Valor total deve ser maior que zero'),
    removidos: z.array(itemRemovidoSchema).optional(),
    adicionais: z.array(adicionalPedidoItemSchema).optional(),
  })
  .refine((v) => v.produto_fabricado_id || v.produto_venda_id, 'Informe o produto');

export const vendaProdutoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  cliente_id: z.number().int().positive('Cliente e obrigatorio'),
  valor_total: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).optional(),
  data_venda: z.string().min(1, 'Data e obrigatoria'),
  contas_receber_id: z.number().int().positive().optional(),
  observacao: z.string().max(500).optional(),
  categoria_receber_id: z.number().int().positive().optional(),
  recebido: z.boolean().optional(),
  itens: z.array(vendaProdutoItemSchema).min(1, 'Adicione ao menos um item'),
});

export const vendaProdutoReceberSchema = z.object({
  id: z.number().int().positive('Venda e obrigatoria'),
  data_recebimento: z.string().min(1, 'Data de recebimento e obrigatoria').optional(),
  valor: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Valor deve ser maior que zero'),
  desconto: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).optional(),
  acrescimo: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).optional(),
});

const encomendaItemSchema = z
  .object({
    produto_fabricado_id: z.number().int().positive('Produto e obrigatorio').optional(),
    produto_venda_id: z.number().int().positive('Produto de venda e obrigatorio').optional(),
    quantidade: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Quantidade deve ser maior que zero'),
    valor_unitario: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Valor unitario deve ser maior que zero'),
    valor_total: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Valor total deve ser maior que zero'),
    removidos: z.array(itemRemovidoSchema).optional(),
    adicionais: z.array(adicionalPedidoItemSchema).optional(),
  })
  .refine((v) => v.produto_fabricado_id || v.produto_venda_id, 'Informe o produto');

export const encomendaBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  cliente_id: z.number().int().positive('Cliente e obrigatorio'),
  valor_total: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).optional(),
  data_encomenda: z.string().min(1, 'Data e obrigatoria'),
  data_entrega: z.string().optional(),
  observacao: z.string().max(500).optional(),
  forma_pagamento_id: z.number().int().positive().optional(),
  troco_para: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).optional(),
  bandeira_cartao_id: z.number().int().positive().optional(),
  bandeira_cartao_nome: z.string().max(100).optional(),
  itens: z.array(encomendaItemSchema).min(1, 'Adicione ao menos um item'),
});

export const encomendaStatusSchema = z.object({
  id: z.number().int().positive('Encomenda e obrigatoria'),
  status: z.number().int().min(0).max(5, 'Status invalido').optional(),
  data_venda: z.string().optional(),
  recebido: z.boolean().optional(),
  categoria_receber_id: z.number().int().positive().optional(),
  impresso: z.number().int().min(0).max(1).optional(),
});

export const encomendaBaixaSchema = z.object({
  id: z.number().int().positive('Encomenda e obrigatoria'),
  id_encomenda: z.number().int().positive().optional(),
  data_venda: z.string().min(1, 'Data da venda e obrigatoria'),
  recebido: z.boolean().optional(),
  categoria_receber_id: z.number().int().positive().optional(),
});

export const fabricacaoCustoAdicionalBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  fabricacao_id: z.number().int().positive('Fabricacao e obrigatorio'),
  custo_adicional_tipo_id: z.number().int().positive('Tipo de custo adicional e obrigatorio'),
  valor: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Valor deve ser maior que zero'),
});

export const estoqueInsumoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  insumo_id: z.number().int().positive('Insumo e obrigatorio'),
  quantidade: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v >= 0, 'Quantidade nao pode ser negativa'),
  data_atualizacao: z.string().min(1, 'Data e obrigatoria'),
  observacao: z.string().max(500).optional(),
});

export const estoqueProdutoFabricadoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  produto_fabricado_id: z.number().int().positive('Produto e obrigatorio'),
  quantidade: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v >= 0, 'Quantidade nao pode ser negativa'),
  data_atualizacao: z.string().min(1, 'Data e obrigatoria'),
  observacao: z.string().max(500).optional(),
});

export const logomarcaBodySchema = z.object({
  id: z.number().int().positive('ID da empresa e obrigatorio'),
  logomarca: z.string().max(11 * 1024 * 1024, 'Imagem muito grande').optional().or(z.literal('')),
});

export const empresaBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  razao_social: z.string().min(1, 'Razao social e obrigatoria').max(200),
  fantasia: z.string().max(200).optional().or(z.literal('')),
  cnpj_cpf: z.string().max(20).optional().or(z.literal('')).refine(
    (value) => !value || validarDocumento(value),
    { message: 'CPF/CNPJ invalido' },
  ),
  inscricao_estadual_identidade: z.string().max(20).optional().or(z.literal('')),
  regime_tributario: z.string().max(50).optional().or(z.literal('')),
  endereco: z.string().max(500).optional().or(z.literal('')),
  telefone: z.string().max(20).optional().or(z.literal('')),
  celular: z.string().max(20).optional().or(z.literal('')),
  email: z.string().email('Email invalido').max(200).optional().or(z.literal('')),
  chave_pix: z.string().max(255).optional().or(z.literal('')),
  logomarca: z.string().max(255).optional().or(z.literal('')),
  delivery: z.number().int().min(0).max(1).optional(),
});

export const empresaTokenBodySchema = z.object({
  id: z.number().int().positive('ID da empresa e obrigatorio'),
});

export const empresaStatusBodySchema = z.object({
  id: z.number().int().positive('ID da empresa e obrigatorio'),
  status: z.number().int().min(0).max(1),
});

export const moduloBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  nome: z.string().min(1, 'Nome e obrigatorio').max(255),
  descricao: z.string().max(500).optional().or(z.literal('')),
});

export const moduloFormularioBodySchema = z.object({
  modulo_id: z.number().int().positive('Modulo e obrigatorio'),
  formularios: z.array(z.number().int().positive()),
  abertura: z.number().int().optional(),
});

export const empresaModuloBodySchema = z.object({
  empresa_id: z.number().int().positive('Empresa e obrigatorio'),
  modulos: z.array(z.number().int().positive()),
});

export const usuarioEmpresaBodySchema = z.object({
  usuario_id: z.number().int().positive('Usuario e obrigatorio'),
  empresas: z.array(z.number().int().positive()),
});

export const perdaInsumoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  insumo_id: z.number().int().positive('Insumo e obrigatorio'),
  quantidade: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Quantidade deve ser maior que zero'),
  data_perda: z.string().min(1, 'Data e obrigatoria'),
  motivo: z.string().max(500).optional().or(z.literal('')),
});

export const perdaProdutoFabricadoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  produto_fabricado_id: z.number().int().positive('Produto e obrigatorio'),
  quantidade: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Quantidade deve ser maior que zero'),
  data_perda: z.string().min(1, 'Data e obrigatoria'),
  motivo: z.string().max(500).optional().or(z.literal('')),
});

export const usoConsumoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  produto_fabricado_id: z.number().int().positive('Produto e obrigatorio'),
  quantidade: z.union([z.number(), z.string().transform((s) => parseFloat(s))]).refine((v) => v > 0, 'Quantidade deve ser maior que zero'),
  data_uso: z.string().min(1, 'Data e obrigatoria'),
  motivo: z.string().max(500).optional().or(z.literal('')),
});

export const loginBodySchema = z.object({
  login: z.string().min(1).max(200).optional(),
  senha: z.string().min(1).max(100).optional(),
  pin: z.string().min(4).max(10).optional(),
  empresa: z.union([z.number().int().positive(), z.string().min(1)]).optional(),
}).refine(
  (data) => {
    if (data.pin) return true;
    return !!data.login && !!data.senha;
  },
  { message: 'Informe login e senha, ou PIN', path: ['login'] }
);

export const primeiroAcessoBodySchema = z.object({
  token: z.string().min(1, 'Token e obrigatorio').max(50),
  nome: z.string().min(2, 'Nome e obrigatorio').max(100),
  email: z.string().email('Email invalido').max(100),
  senha: z.string().min(4, 'Senha deve ter pelo menos 4 caracteres').max(72),
});

export const redefinirSenhaPublicaBodySchema = z.object({
  login: z.string().min(1, 'Login e obrigatorio').max(200),
  empresa: z.string().min(1, 'Empresa e obrigatoria').max(20),
  senhaAtual: z.string().min(1, 'Senha atual e obrigatoria').max(100),
  novaSenha: z.string().min(4, 'Nova senha deve ter pelo menos 4 caracteres').max(100),
});

export const formaPagamentoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  descricao: z.string().min(1, 'Descricao e obrigatoria').max(100),
  classificacao: z.string().max(50).optional(),
  status: z.number().int().min(0).max(1).optional(),
});

export const formaPagamentoSaveSchema = z.union([
  formaPagamentoBodySchema,
  formaPagamentoBodySchema.array(),
]);

export const condicaoPagamentoBodySchema = z.object({
  codigo: z.number().int().positive().optional(),
  id: z.number().int().positive().optional(),
  descricao: z.string().min(1, 'Descricao e obrigatoria').max(100),
  qtd_parcelas: z.number().int().positive().optional(),
  dias_primeiro_vencimento: z.number().int().min(0).optional(),
  dias_intervalo: z.number().int().min(0).optional(),
  status: z.number().int().min(0).max(1).optional(),
  parcelamento_fixo: z.number().int().min(0).max(1).optional(),
  dia_vencimento_fixo: z.number().int().min(1).max(31).nullable().optional(),
  a_vista: z.number().int().min(0).max(1).optional(),
});

export const condicaoPagamentoSaveSchema = z.union([
  condicaoPagamentoBodySchema,
  condicaoPagamentoBodySchema.array(),
]);