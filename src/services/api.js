// Servicio centralizado: todas las direcciones de la API de iNaturalist están en este archivo.

const BASE_URL = 'https://api.inaturalist.org/v1';

// 7254 es el identificador de Paraguay en iNaturalist.
const PARAGUAY_ID = 7254;

// Filtros comunes: registros de Paraguay, nombres en español y solo observaciones verificadas.
const PARAGUAY_FILTERS = {
  place_id: PARAGUAY_ID,
  preferred_place_id: PARAGUAY_ID,
  locale: 'es',
  quality_grade: 'research',
};

// Arma una URL completa. URLSearchParams codifica los caracteres especiales (tildes, ñ, espacios)
// y aquí se descartan los parámetros vacíos para no enviarlos a la API.
function buildUrl(path, params) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      searchParams.set(key, value);
    }
  });

  return `${BASE_URL}${path}?${searchParams}`;
}

export const endpoints = {
  // Especies observadas en Paraguay, de la más observada a la menos observada.
  // Se puede filtrar por grupo (iconicTaxon) y buscar por nombre común o científico (query).
  speciesList: ({ iconicTaxon, query, perPage = 24 } = {}) =>
    buildUrl('/observations/species_counts', {
      ...PARAGUAY_FILTERS,
      iconic_taxa: iconicTaxon,
      taxon_name: query,
      per_page: perPage,
    }),
};

// Convierte un resultado de la API en un objeto simple, solo con los datos que usa la app.
export function toSpeciesSummary({ count, taxon }) {
  return {
    id: taxon.id,
    commonName: taxon.preferred_common_name ?? taxon.name,
    scientificName: taxon.name,
    photoUrl: taxon.default_photo?.medium_url ?? null,
    observationsCount: count,
  };
}
