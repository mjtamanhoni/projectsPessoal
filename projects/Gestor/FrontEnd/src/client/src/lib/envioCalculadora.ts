import { formatarDataBR } from '@/lib/calculadora';

export type ValorCalculado =
  | { tipo: 'numero'; numero: number }
  | { tipo: 'data'; data: Date }
  | { tipo: 'hora'; hora: string };

export type TipoCampo = 'numero' | 'data' | 'hora' | 'datahora' | 'mes' | 'texto' | 'incompativel';

export interface DescritorCampo {
  tipo: TipoCampo;
  inputType?: string;
  placeholder?: string;
  maxLength?: number;
  step?: string | null;
  casasDecimais?: number | null;
}

function formatarDataIso(data: Date): string {
  const ano = String(data.getUTCFullYear()).padStart(4, '0');
  const mes = String(data.getUTCMonth() + 1).padStart(2, '0');
  const dia = String(data.getUTCDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

function incluirSegundos(step?: string | null): boolean {
  if (!step) return false;
  const valor = Number(step);
  return Number.isFinite(valor) && valor > 0 && valor < 60;
}

export function montarTextoEnvio(
  campo: DescritorCampo,
  valor: ValorCalculado
): { texto: string } | { erro: string } {
  if (campo.tipo === 'incompativel') {
    return { erro: 'Este campo não aceita valores da calculadora.' };
  }
  if (campo.tipo === 'numero' && valor.tipo !== 'numero') {
    return { erro: 'Este campo espera um número.' };
  }
  if (
    (campo.tipo === 'data' || campo.tipo === 'mes' || campo.tipo === 'datahora') &&
    valor.tipo !== 'data'
  ) {
    return { erro: 'Este campo espera uma data. Use a aba Datas em Somar / Subtrair.' };
  }
  if (campo.tipo === 'hora' && valor.tipo !== 'hora') {
    return { erro: 'Este campo espera um horário. Use a aba Horas.' };
  }

  if (valor.tipo === 'numero') {
    const numero = Number(valor.numero.toPrecision(12));
    if (campo.inputType === 'number') {
      return { texto: String(numero) };
    }
    const casas = campo.casasDecimais ?? null;
    return {
      texto: new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: casas ?? 0,
        maximumFractionDigits: casas ?? 10,
      }).format(numero),
    };
  }

  if (valor.tipo === 'data') {
    if (campo.tipo === 'mes') return { texto: formatarDataIso(valor.data).slice(0, 7) };
    if (campo.tipo === 'datahora') return { texto: `${formatarDataIso(valor.data)}T00:00` };
    if (campo.tipo === 'data' && campo.inputType === 'date') {
      return { texto: formatarDataIso(valor.data) };
    }
    return { texto: formatarDataBR(valor.data) };
  }

  if (campo.tipo === 'hora') {
    const doisPontos = (campo.placeholder?.match(/:/g) ?? []).length >= 2;
    const comSegundos =
      campo.inputType === 'time'
        ? incluirSegundos(campo.step)
        : doisPontos || (campo.maxLength ?? 0) >= 8;
    return { texto: comSegundos ? valor.hora : valor.hora.slice(0, 5) };
  }

  return { texto: valor.hora };
}

const TIPOS_IGNORADOS = new Set([
  'button',
  'submit',
  'reset',
  'checkbox',
  'radio',
  'file',
  'range',
  'color',
  'image',
  'hidden',
]);

function ehCampoEditavel(elemento: Element | null): elemento is HTMLElement {
  if (!elemento || !(elemento instanceof HTMLElement)) return false;
  if (elemento instanceof HTMLInputElement) {
    if (TIPOS_IGNORADOS.has(elemento.type)) return false;
    if (elemento.disabled || elemento.readOnly) return false;
    return true;
  }
  if (elemento instanceof HTMLTextAreaElement) {
    return !elemento.disabled && !elemento.readOnly;
  }
  return elemento.isContentEditable;
}

let campoAlvo: HTMLElement | null = null;
let rastreando = false;

export function iniciarRastreamentoCampoAlvo(): () => void {
  if (rastreando) return () => {};
  rastreando = true;
  const aoFocar = (evento: FocusEvent) => {
    const alvo = evento.target as Element | null;
    if (!ehCampoEditavel(alvo)) return;
    if (alvo.closest('[data-calculadora]')) return;
    if (alvo.closest('header')) return;
    campoAlvo = alvo;
  };
  document.addEventListener('focusin', aoFocar, true);
  return () => {
    document.removeEventListener('focusin', aoFocar, true);
    rastreando = false;
  };
}

export function getCampoAlvo(): HTMLElement | null {
  if (!campoAlvo || !document.contains(campoAlvo)) return null;
  if (campoAlvo instanceof HTMLInputElement && (campoAlvo.disabled || campoAlvo.readOnly)) {
    return null;
  }
  if (campoAlvo instanceof HTMLTextAreaElement && (campoAlvo.disabled || campoAlvo.readOnly)) {
    return null;
  }
  return campoAlvo;
}

function casasDecimaisPlaceholder(el: HTMLInputElement): number | null {
  const match = /,(\d+)\s*$/.exec(el.placeholder || '');
  return match ? match[1].length : null;
}

function tipoDoTexto(el: HTMLInputElement): TipoCampo {
  const placeholder = (el.placeholder || '').toLowerCase();
  if (placeholder.includes('dd/mm') || placeholder.includes('data')) return 'data';
  if (placeholder.includes('hh:mm') || placeholder.includes('00:00')) return 'hora';
  if (placeholder.includes(',')) return 'numero';
  if (el.inputMode === 'numeric' || el.inputMode === 'decimal') return 'numero';
  if (/^[0-9]+$/.test(placeholder)) return 'numero';
  return 'texto';
}

export function descreverCampo(elemento: HTMLElement): DescritorCampo {
  if (elemento instanceof HTMLTextAreaElement || elemento.isContentEditable) {
    return { tipo: 'texto' };
  }
  if (!(elemento instanceof HTMLInputElement)) {
    return { tipo: 'texto' };
  }
  let tipo: TipoCampo;
  switch (elemento.type) {
    case 'number':
      tipo = 'numero';
      break;
    case 'date':
      tipo = 'data';
      break;
    case 'time':
      tipo = 'hora';
      break;
    case 'month':
      tipo = 'mes';
      break;
    case 'datetime-local':
      tipo = 'datahora';
      break;
    case 'text':
    case 'search':
    case 'tel':
      tipo = tipoDoTexto(elemento);
      break;
    default:
      tipo = 'incompativel';
  }
  return {
    tipo,
    inputType: elemento.type,
    placeholder: elemento.placeholder,
    maxLength: elemento.maxLength > 0 ? elemento.maxLength : undefined,
    step: elemento.getAttribute('step'),
    casasDecimais: casasDecimaisPlaceholder(elemento),
  };
}

function definirValor(elemento: HTMLElement, texto: string): void {
  if (elemento instanceof HTMLInputElement || elemento instanceof HTMLTextAreaElement) {
    const prototipo =
      elemento instanceof HTMLTextAreaElement
        ? HTMLTextAreaElement.prototype
        : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(prototipo, 'value')?.set;
    setter?.call(elemento, texto);
    elemento.dispatchEvent(new Event('input', { bubbles: true }));
    elemento.dispatchEvent(new Event('change', { bubbles: true }));
    return;
  }
  if (elemento.isContentEditable) {
    elemento.textContent = texto;
    elemento.dispatchEvent(new InputEvent('input', { bubbles: true, data: texto }));
  }
}

export function enviarParaCampo(elemento: HTMLElement, valor: ValorCalculado): string | null {
  const resultado = montarTextoEnvio(descreverCampo(elemento), valor);
  if ('erro' in resultado) return resultado.erro;
  definirValor(elemento, resultado.texto);
  return null;
}

export function focarCampoAlvo(elemento: HTMLElement): void {
  try {
    elemento.focus({ preventScroll: false });
  } catch {
    elemento.focus();
  }
}

export function rotuloCampo(elemento: HTMLElement): string {
  const aria = elemento.getAttribute('aria-label');
  if (aria) return aria;
  const id = elemento.id;
  if (id) {
    const label = Array.from(document.querySelectorAll('label')).find((l) => l.htmlFor === id);
    const texto = label?.textContent?.trim();
    if (texto) return texto;
  }
  const wrapper = elemento.closest('div');
  const label = wrapper?.querySelector('label');
  const texto = label?.textContent?.trim();
  if (texto) return texto;
  return elemento.getAttribute('placeholder') || elemento.getAttribute('name') || 'campo selecionado';
}
