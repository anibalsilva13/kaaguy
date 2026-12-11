import { useEffect, useState } from 'react';

// Hook propio: pide datos a una URL y devuelve el resultado junto con los estados de carga y error.
// Se basa en el ejemplo de la clase, con una corrección: el error se reinicia en cada petición.
export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Si la URL cambia o el componente desaparece antes de que llegue la respuesta,
    // esta bandera evita guardar datos que ya no sirven.
    let ignore = false;

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Error ${response.status}`);
        }
        const json = await response.json();
        if (!ignore) setData(json);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchData();

    // Función de limpieza: React la ejecuta antes de la siguiente petición o al salir de la página.
    return () => {
      ignore = true;
    };
  }, [url]);

  return { data, loading, error };
}
