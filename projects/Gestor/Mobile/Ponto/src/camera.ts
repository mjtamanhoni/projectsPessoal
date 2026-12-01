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

async function tirarFotoCom(source: CameraSource): Promise<string> {
  const photo = await Camera.getPhoto({
    resultType: CameraResultType.DataUrl,
    source,
    direction: CameraDirection.Front,
    quality: 60,
    width: 480,
    height: 480,
    correctOrientation: true,
    saveToGallery: false,
    allowEditing: false,
  });
  if (!photo.dataUrl) {
    throw new Error('Não foi possível capturar a foto.');
  }
  return photo.dataUrl;
}

export async function capturarFoto(): Promise<string> {
  try {
    return await tirarFotoCom(CameraSource.Camera);
  } catch (e) {
    const msg = String((e as Error)?.message ?? e).toLowerCase();
    if (msg.includes('cancel')) {
      throw new Error('CAPTURA_CANCELADA');
    }
    return await tirarFotoCom(CameraSource.Prompt);
  }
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
