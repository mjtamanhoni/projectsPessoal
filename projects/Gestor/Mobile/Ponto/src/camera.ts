import {
  Camera,
  CameraDirection,
  CameraResultType,
  CameraSource,
} from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';

export interface Localizacao {
  lat: number;
  lng: number;
  accuracy: number;
}

export interface OpcoesCaptura {
  qualidade?: number;
  tamanho?: number;
}

async function tirarFotoCom(source: CameraSource, opcoes?: OpcoesCaptura): Promise<string> {
  const photo = await Camera.getPhoto({
    resultType: CameraResultType.DataUrl,
    source,
    direction: CameraDirection.Front,
    quality: opcoes?.qualidade ?? 60,
    width: opcoes?.tamanho ?? 480,
    height: opcoes?.tamanho ?? 480,
    correctOrientation: true,
    saveToGallery: false,
    allowEditing: false,
  });
  if (!photo.dataUrl) {
    throw new Error('Não foi possível capturar a foto.');
  }
  return photo.dataUrl;
}

export async function capturarFoto(opcoes?: OpcoesCaptura): Promise<string> {
  try {
    return await tirarFotoCom(CameraSource.Camera, opcoes);
  } catch (e) {
    const msg = String((e as Error)?.message ?? e).toLowerCase();
    if (msg.includes('cancel')) {
      throw new Error('CAPTURA_CANCELADA');
    }
    return await tirarFotoCom(CameraSource.Prompt, opcoes);
  }
}

function carregarImagem(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Não foi possível processar a imagem.'));
    img.src = dataUrl;
  });
}

async function quadradoRedimensionado(
  dataUrl: string,
  tamanho: number,
  qualidade: number
): Promise<string> {
  const img = await carregarImagem(dataUrl);
  const largura = img.naturalWidth || img.width;
  const altura = img.naturalHeight || img.height;
  const lado = Math.min(largura, altura);
  const sx = (largura - lado) / 2;
  const sy = (altura - lado) / 2;
  const canvas = document.createElement('canvas');
  canvas.width = tamanho;
  canvas.height = tamanho;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Não foi possível processar a imagem.');
  }
  ctx.drawImage(img, sx, sy, lado, lado, 0, 0, tamanho, tamanho);
  return canvas.toDataURL('image/jpeg', qualidade);
}

export interface FotoPerfil {
  fotoRosto: string;
  fotoPerfil: string;
}

// Captura em alta qualidade para o avatar e deriva uma versao reduzida para a
// foto_rosto (mesma qualidade usada no ponto), preservando a comparacao facial.
export async function capturarFotoPerfil(): Promise<FotoPerfil> {
  const captura = await capturarFoto({ qualidade: 90, tamanho: 1080 });
  const [fotoRosto, fotoPerfil] = await Promise.all([
    quadradoRedimensionado(captura, 480, 0.6),
    quadradoRedimensionado(captura, 900, 0.85),
  ]);
  return { fotoRosto, fotoPerfil };
}

export async function obterLocalizacao(): Promise<Localizacao> {
  try {
    await Geolocation.requestPermissions();
  } catch {
    /* no navegador a permissão é pedida pelo próprio getCurrentPosition */
  }

  const pos = await Geolocation.getCurrentPosition({
    enableHighAccuracy: true,
    timeout: 20000,
    maximumAge: 0,
  });

  return {
    lat: pos.coords.latitude,
    lng: pos.coords.longitude,
    accuracy: pos.coords.accuracy,
  };
}
