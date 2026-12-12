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

  // Ficha completa de una especie: fotos, descripción, clasificación y estado de conservación.
  speciesDetail: (id) =>
    buildUrl(`/taxa/${encodeURIComponent(id)}`, { locale: 'es', preferred_place_id: PARAGUAY_ID }),

  // Cantidad de observaciones verificadas de una especie en Paraguay.
  // per_page: 0 pide solo el total, sin la lista de observaciones.
  paraguayObservations: (id) =>
    buildUrl('/observations', {
      taxon_id: id,
      place_id: PARAGUAY_ID,
      quality_grade: 'research',
      per_page: 0,
    }),

  // Cantidad de especies de cada grupo en Paraguay, todo en una sola petición.
  groupCounts: () =>
    buildUrl('/observations/iconic_taxa_species_counts', {
      place_id: PARAGUAY_ID,
      quality_grade: 'research',
    }),
};

// Convierte la lista de conteos en un objeto fácil de consultar: { Aves: 570, Mammalia: 96, … }.
export function toGroupCounts(results) {
  return Object.fromEntries(results.map(({ taxon, count }) => [taxon.name, count]));
}

// Solo usamos fotos con licencia libre (Creative Commons). Las que tienen
// "todos los derechos reservados" llegan sin license_code y no se pueden reutilizar.
function hasFreeLicense(photo) {
  return Boolean(photo?.license_code);
}

// Convierte HTML en texto plano sin ejecutarlo: DOMParser arma un documento aparte
// y solo leemos su texto. Es más seguro que insertar HTML de otro sitio en la página.
function htmlToText(html) {
  if (!html) return '';
  return new DOMParser().parseFromString(html, 'text/html').body.textContent.trim();
}

// Niveles de la clasificación que mostramos en la ficha, de mayor a menor.
const CLASSIFICATION_RANKS = [
  { rank: 'kingdom', label: 'Reino' },
  { rank: 'class', label: 'Clase' },
  { rank: 'order', label: 'Orden' },
  { rank: 'family', label: 'Familia' },
];

// Convierte un resultado de la lista en un objeto simple, solo con los datos que usa la app.
export function toSpeciesSummary({ count, taxon }) {
  const photo = hasFreeLicense(taxon.default_photo) ? taxon.default_photo : null;

  return {
    id: taxon.id,
    commonName: taxon.preferred_common_name ?? taxon.name,
    scientificName: taxon.name,
    photoUrl: photo?.medium_url ?? null,
    photoCredit: photo?.attribution ?? null,
    observationsCount: count,
  };
}

// Convierte la ficha de la API en un objeto simple para la página de detalle.
export function toSpeciesDetail(taxon) {
  const photos = (taxon.taxon_photos ?? [])
    .map(({ photo }) => photo)
    .filter(hasFreeLicense)
    .map((photo) => ({
      id: photo.id,
      url: photo.large_url ?? photo.medium_url,
      thumbnailUrl: photo.small_url ?? photo.square_url,
      credit: photo.attribution,
    }));

  const classification = CLASSIFICATION_RANKS.map(({ rank, label }) => {
    const ancestor = taxon.ancestors?.find((item) => item.rank === rank);
    if (!ancestor) return null;
    return {
      label,
      commonName: ancestor.preferred_common_name ?? null,
      scientificName: ancestor.name,
    };
  }).filter(Boolean);

  return {
    id: taxon.id,
    commonName: taxon.preferred_common_name ?? taxon.name,
    scientificName: taxon.name,
    iconicTaxon: taxon.iconic_taxon_name,
    description: htmlToText(taxon.wikipedia_summary),
    conservationStatus: taxon.conservation_status?.status ?? null,
    worldObservations: taxon.observations_count,
    photos,
    classification,
    inaturalistUrl: `https://www.inaturalist.org/taxa/${taxon.id}`,
  };
}
