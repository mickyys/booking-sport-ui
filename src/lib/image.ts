import type { SyntheticEvent } from 'react';

export const FALLBACK_IMAGE = '/images/cancha1.jpeg';

export const withImageFallback = (e: SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget;
  if (img.src.endsWith(FALLBACK_IMAGE)) return;
  img.src = FALLBACK_IMAGE;
};

// Comprueba que la URL cargue realmente como imagen en el navegador.
export const isLoadableImage = (url: string, timeoutMs = 8000): Promise<boolean> =>
  new Promise((resolve) => {
    const img = new Image();
    const timer = setTimeout(() => resolve(false), timeoutMs);
    img.onload = () => {
      clearTimeout(timer);
      resolve(true);
    };
    img.onerror = () => {
      clearTimeout(timer);
      resolve(false);
    };
    img.src = url;
  });
