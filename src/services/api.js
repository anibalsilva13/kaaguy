// Servicio centralizado: todas las direcciones de la API de iNaturalist están en este archivo.

const BASE_URL = 'https://api.inaturalist.org/v1';

// 7254 es el identificador de Paraguay en iNaturalist.
const PARAGUAY_ID = 7254;

// Filtros comunes: registros de Paraguay, nombres en español y solo observaciones verificadas.
const PARAGUAY_FILTERS = `place_id=${PARAGUAY_ID}&preferred_place_id=${PARAGUAY_ID}&locale=es&quality_grade=research`;

export const endpoints = {
  // Especies con más observaciones en Paraguay, de mayor a menor.
  topSpecies: (perPage = 12) =>
    `${BASE_URL}/observations/species_counts?${PARAGUAY_FILTERS}&per_page=${perPage}`,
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
