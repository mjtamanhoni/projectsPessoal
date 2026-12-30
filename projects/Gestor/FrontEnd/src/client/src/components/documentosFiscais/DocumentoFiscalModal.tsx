import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Download, ExternalLink, Loader2, Mail, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/context/ToastContext';
import api, { getErrorMsg } from '@/lib/api';

export type TipoDocumentoFiscal = 'Danfe' | 'XML';

export interface DocumentoFiscalSelecionado {
  nome: string;
  tamanho: number;
  modificado: string;
  competencia: string;
  tipo: TipoDocumentoFiscal;
  caminho: string;
}

interface DocumentoFiscalModalProps {
  documento: DocumentoFiscalSelecionado | null;
  onClose: () => void;
}

type TipoPreview = 'pdf' | 'imagem' | 'xml' | 'outro';

function competenciaTexto(competencia: string): string {
  const digitos = competencia.replace(/\D/g, '');
  if (digitos.length < 6) return competencia;
  return `${digitos.slice(4, 6)}/${digitos.slice(0, 4)}`;
}

function formatarTamanho(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const unidades = ['B', 'KB', 'MB', 'GB'];
  let valor = bytes;
  let indice = 0;
  while (valor >= 1024 && indice < unidades.length - 1) {
    valor /= 1024;
    indice += 1;
  }
  return `${valor.toLocaleString('pt-BR', { maximumFractionDigits: indice === 0 ? 0 : 1 })} ${unidades[indice]}`;
}

function extensaoArquivo(nome: string): string {
  const partes = nome.toLowerCase().split('.');
  return partes.length > 1 ? (partes.pop() ?? '') : '';
}

function mimeDoDocumento(documento: DocumentoFiscalSelecionado): string {
  if (documento.tipo === 'XML') return 'application/xml';
  switch (extensaoArquivo(documento.nome)) {
    case 'pdf':
      return 'application/pdf';
    case 'png':
      return 'image/png';
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    default:
      return 'application/octet-stream';
  }
}

function tipoPreviewDoDocumento(documento: DocumentoFiscalSelecionado): TipoPreview {
  if (documento.tipo === 'XML') return 'xml';
  const ext = extensaoArquivo(documento.nome);
  if (ext === 'pdf') return 'pdf';
  if (ext === 'png' || ext === 'jpg' || ext === 'jpeg') return 'imagem';
  return 'outro';
}

function formatarXml(xml: string): string {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xml, 'application/xml');
    if (doc.getElementsByTagName('parsererror').length > 0 || !doc.documentElement) return xml.trim();
    const linhas: string[] = [];
    const indentar = (no: Node, nivel: number) => {
      const espaco = '  '.repeat(nivel);
      if (no.nodeType === Node.ELEMENT_NODE) {
        const el = no as Element;
        const atributos = Array.from(el.attributes)
          .map((a) => ` ${a.name}="${a.value}"`)
          .join('');
        const filhos = Array.from(el.childNodes).filter(
          (n) =>
            n.nodeType === Node.ELEMENT_NODE ||
            n.nodeType === Node.CDATA_SECTION_NODE ||
            (n.nodeType === Node.TEXT_NODE && Boolean(n.textContent?.trim())),
        );
        if (filhos.length === 0) {
          linhas.push(`${espaco}<${el.tagName}${atributos}/>`);
          return;
        }
        if (filhos.length === 1 && filhos[0].nodeType === Node.TEXT_NODE) {
          linhas.push(`${espaco}<${el.tagName}${atributos}>${filhos[0].textContent?.trim() ?? ''}</${el.tagName}>`);
          return;
        }
        linhas.push(`${espaco}<${el.tagName}${atributos}>`);
        filhos.forEach((filho) => indentar(filho, nivel + 1));
        linhas.push(`${espaco}</${el.tagName}>`);
        return;
      }
      if (no.nodeType === Node.TEXT_NODE || no.nodeType === Node.CDATA_SECTION_NODE) {
        const texto = (no.textContent ?? '').trim();
        if (texto) linhas.push(`${espaco}${texto}`);
      }
    };
    indentar(doc.documentElement, 0);
    return linhas.join('\n');
  } catch {
    return xml.trim();
  }
}

export function DocumentoFiscalModal({ documento, onClose }: DocumentoFiscalModalProps) {
  const { addToast } = useToast();
  const urlRef = useRef<string | null>(null);
  const [arquivo, setArquivo] = useState<Blob | null>(null);
  const [arquivoUrl, setArquivoUrl] = useState<string | null>(null);
  const [textoXml, setTextoXml] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [enviandoEmail, setEnviandoEmail] = useState(false);
  const [compartilhando, setCompartilhando] = useState(false);

  useEffect(() => {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
    setArquivo(null);
    setArquivoUrl(null);
    setTextoXml(null);
    setErro(null);
    setEmail('');
    setMensagem('');
    setEnviandoEmail(false);
    setCompartilhando(false);
    if (!documento) {
      setCarregando(false);
      return;
    }

    let ativo = true;
    setCarregando(true);
    const carregar = async () => {
      try {
        const res = await api.get('/documentos-fiscais/download', {
          params: {
            data_competencia: documento.competencia,
            tipo: documento.tipo,
            nome: documento.nome,
          },
          responseType: 'blob',
        });
        if (!ativo) return;
        const mime = mimeDoDocumento(documento);
        const recebido = res.data as Blob;
        const blob = recebido.type === mime ? recebido : new Blob([recebido], { type: mime });
        const url = URL.createObjectURL(blob);
        urlRef.current = url;
        setArquivo(blob);
        setArquivoUrl(url);
        if (documento.tipo === 'XML') {
          const texto = await blob.text();
          if (ativo) setTextoXml(formatarXml(texto));
        }
      } catch (err) {
        if (ativo) setErro(getErrorMsg(err, 'Erro ao abrir documento'));
      } finally {
        if (ativo) setCarregando(false);
      }
    };
    void carregar();

    return () => {
      ativo = false;
      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current);
        urlRef.current = null;
      }
    };
  }, [documento]);

  const tipoPreview = useMemo<TipoPreview>(() => {
    if (!documento) return 'outro';
    return tipoPreviewDoDocumento(documento);
  }, [documento]);

  const baixar = () => {
    if (!documento || !arquivoUrl) return;
    const link = document.createElement('a');
    link.href = arquivoUrl;
    link.download = documento.nome;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const compartilhar = async () => {
    if (!documento || !arquivo) return;
    setCompartilhando(true);
    try {
      const file = new File([arquivo], documento.nome, {
        type: arquivo.type || mimeDoDocumento(documento),
      });
      const titulo = `Documento fiscal ${documento.tipo} - ${competenciaTexto(documento.competencia)}`;
      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function' &&
        navigator.canShare?.({ files: [file] })
      ) {
        await navigator.share({ files: [file], title: documento.nome, text: titulo });
        return;
      }
      baixar();
      addToast(
        'info',
        'Compartilhamento direto indisponível neste dispositivo. O arquivo foi baixado; compartilhe-o manualmente.',
      );
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      addToast('error', err instanceof Error ? err.message : 'Erro ao compartilhar documento');
    } finally {
      setCompartilhando(false);
    }
  };

  const enviarEmail = async (e: FormEvent) => {
    e.preventDefault();
    if (!documento || enviandoEmail) return;
    const destino = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(destino)) {
      addToast('warning', 'Informe um e-mail de destino válido');
      return;
    }
    setEnviandoEmail(true);
    try {
      await api.post('/documentos-fiscais/enviar-email', {
        data_competencia: documento.competencia,
        tipo: documento.tipo,
        nome: documento.nome,
        email: destino,
        mensagem: mensagem.trim() || undefined,
      });
      addToast('success', `Documento enviado para ${destino}`);
      setEmail('');
      setMensagem('');
    } catch (err) {
      const resposta = (err as { response?: { status?: number; data?: { codigo?: string } } })?.response;
      if (resposta?.status === 503 && resposta.data?.codigo === 'smtp_nao_configurado') {
        baixar();
        const assunto = `Documento fiscal ${documento.tipo} - ${competenciaTexto(documento.competencia)}`;
        const corpo = mensagem.trim() || `Segue em anexo o documento fiscal ${documento.nome}.`;
        const mailto = `mailto:${destino}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
        window.setTimeout(() => {
          window.location.href = mailto;
        }, 300);
        addToast(
          'info',
          'O envio automático de e-mail não está configurado no servidor. O arquivo foi baixado e o cliente de e-mail foi aberto; anexe o arquivo manualmente.',
        );
      } else {
        addToast('error', getErrorMsg(err, 'Erro ao enviar e-mail'));
      }
    } finally {
      setEnviandoEmail(false);
    }
  };

  const badgeClass =
    documento?.tipo === 'XML' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700';

  return (
    <Modal
      isOpen={documento !== null}
      onClose={onClose}
      title={documento ? `${documento.tipo} — ${documento.nome}` : 'Visualizar documento fiscal'}
      maxWidth="max-w-5xl"
    >
      {documento && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
            <span className={`inline-flex px-2 py-0.5 rounded-full font-semibold ${badgeClass}`}>
              {documento.tipo}
            </span>
            <span className="font-medium text-text-primary break-all">{documento.nome}</span>
            <span>· Competência {competenciaTexto(documento.competencia)}</span>
            <span>· {formatarTamanho(documento.tamanho)}</span>
          </div>

          <div className="overflow-hidden rounded-xl border border-border-subtle bg-bg-muted/40">
            <div className="flex items-center justify-between gap-2 border-b border-border-subtle px-3 py-2">
              <span className="text-xs font-medium text-text-secondary">Visualização</span>
              {tipoPreview === 'pdf' && arquivoUrl && (
                <button
                  type="button"
                  onClick={() => window.open(arquivoUrl, '_blank', 'noopener,noreferrer')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent-primary hover:underline"
                >
                  <ExternalLink size={13} /> Abrir em nova aba
                </button>
              )}
            </div>
            <div className="flex min-h-[280px] max-h-[62vh] items-center justify-center overflow-auto">
              {carregando && (
                <div className="flex flex-col items-center gap-2 py-16 text-text-muted">
                  <Loader2 size={24} className="animate-spin" />
                  <span className="text-xs">Carregando documento...</span>
                </div>
              )}
              {!carregando && erro && (
                <p className="p-6 text-center text-sm text-accent-red">{erro}</p>
              )}
              {!carregando && !erro && tipoPreview === 'pdf' && arquivoUrl && (
                <iframe
                  src={arquivoUrl}
                  title={documento.nome}
                  className="h-[62vh] w-full bg-white"
                />
              )}
              {!carregando && !erro && tipoPreview === 'imagem' && arquivoUrl && (
                <img
                  src={arquivoUrl}
                  alt={documento.nome}
                  className="max-h-[62vh] max-w-full object-contain"
                />
              )}
              {!carregando && !erro && tipoPreview === 'xml' && (
                <pre className="w-full whitespace-pre-wrap break-all p-4 font-mono text-xs leading-relaxed text-text-primary">
                  {textoXml ?? 'Carregando XML...'}
                </pre>
              )}
              {!carregando && !erro && tipoPreview === 'outro' && (
                <p className="p-6 text-center text-sm text-text-muted">
                  Pré-visualização não disponível para este tipo de arquivo. Use Baixar ou Compartilhar.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={baixar} disabled={!arquivoUrl}>
              <Download size={16} /> Baixar
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => void compartilhar()}
              disabled={!arquivo || compartilhando}
            >
              {compartilhando ? <Loader2 size={16} className="animate-spin" /> : <Share2 size={16} />}
              Compartilhar
            </Button>
          </div>
          <p className="text-xs text-text-muted">
            Use Compartilhar para enviar o arquivo a redes sociais, WhatsApp ou outros aplicativos disponíveis
            no dispositivo.
          </p>

          <form onSubmit={(e) => void enviarEmail(e)} className="space-y-3 border-t border-border-subtle pt-4">
            <p className="flex items-center gap-2 text-sm font-medium text-text-primary">
              <Mail size={16} /> Enviar por e-mail
            </p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <Input
                label="E-mail de destino *"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="destinatario@exemplo.com"
                disabled={enviandoEmail}
                maxLength={200}
                required
              />
              <Input
                label="Mensagem (opcional)"
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
                placeholder="Mensagem que acompanhará o documento"
                disabled={enviandoEmail}
                maxLength={1000}
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={enviandoEmail || !email.trim()}>
                {enviandoEmail ? <Loader2 size={16} className="animate-spin" /> : <Mail size={16} />}
                {enviandoEmail ? 'Enviando...' : 'Enviar por E-mail'}
              </Button>
            </div>
          </form>
        </div>
      )}
    </Modal>
  );
}
