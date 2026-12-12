import { useEffect } from 'react';

const SITE_NAME = "Ka'aguy";
const DEFAULT_TITLE = "Ka'aguy · Biodiversidad del Paraguay";

// Hook propio: cambia el título de la pestaña del navegador mientras la página está abierta.
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE;

    // Al salir de la página, se vuelve al título general del sitio.
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
