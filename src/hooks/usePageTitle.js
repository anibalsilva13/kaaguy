import { useEffect } from 'react';

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Ka'aguy` : "Ka'aguy · Biodiversidad del Paraguay";
  }, [title]);
}
