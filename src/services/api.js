// Servicio centralizado: todas las direcciones de la API de iNaturalist están en este archivo.

const BASE_URL = 'https://api.inaturalist.org/v1';

// 7254 es el identificador de Paraguay en iNaturalist.
const PARAGUAY_ID = 7254;

// Filtros que repiten casi todas las peticiones: especies de Paraguay,
// nombres en español y solo observaciones verificadas por la comunidad.
const PARAGUAY_FILTERS = `place_id=${PARAGUAY_ID}&preferred_place_id=${PARAGUAY_ID}&locale=es&quality_grade=research`;

export const endpoints = {
  // Especies observadas en Paraguay, de la más observada a la menos observada.
  // Si se indica, filtra por grupo (iconicTaxon), busca por nombre (query) o pide otra página (page).
  speciesList: ({ iconicTaxon, query, page = 1, perPage = 24 } = {}) => {
    let url = `${BASE_URL}/observations/species_counts?${PARAGUAY_FILTERS}&per_page=${perPage}&page=${page}`;

    if (iconicTaxon) {
      url += `&iconic_taxa=${iconicTaxon}`;
    }

    if (query) {
      // encodeURIComponent adapta el texto para usarlo en una URL: "tucán" pasa a ser "tuc%C3%A1n".
      url += `&taxon_name=${encodeURIComponent(query)}`;
    }

    return url;
  },

  // Ficha completa de una especie: fotos, descripción, clasificación y estado de conservación.
  speciesDetail: (id) => `${BASE_URL}/taxa/${id}?locale=es&preferred_place_id=${PARAGUAY_ID}`,

  // Cantidad de registros de una especie en Paraguay. per_page=0 pide solo el total.
  paraguayObservations: (id) =>
    `${BASE_URL}/observations?taxon_id=${id}&place_id=${PARAGUAY_ID}&quality_grade=research&per_page=0`,

  // Cantidad de especies de cada grupo en Paraguay, todo en una sola petición.
  groupCounts: () =>
    `${BASE_URL}/observations/iconic_taxa_species_counts?place_id=${PARAGUAY_ID}&quality_grade=research`,
};

// Solo usamos fotos con licencia libre (Creative Commons). Las que tienen
// "todos los derechos reservados" llegan sin license_code y no se pueden reutilizar.
function hasFreeLicense(photo) {
  return Boolean(photo?.license_code);
}

// La descripción llega con etiquetas HTML (por ejemplo, <b>jaguar</b>).
// Esta expresión borra todo lo que está entre < y >, y deja solo el texto.
function removeHtmlTags(text) {
  return text ? text.replace(/<[^>]+>/g, '').trim() : '';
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
  // Fotos: recorremos todas y guardamos solo las que tienen licencia libre.
  const photos = [];
  for (const item of taxon.taxon_photos ?? []) {
    const photo = item.photo;
    if (hasFreeLicense(photo)) {
      // La misma foto en tres tamaños: grande (galería), mediana (tarjetas) y chica (miniaturas).
      photos.push({
        id: photo.id,
        url: photo.large_url,
        mediumUrl: photo.medium_url,
        thumbnailUrl: photo.small_url,
        credit: photo.attribution,
      });
    }
  }

  // Clasificación: buscamos cada nivel (reino, clase…) entre los "ancestros" de la especie.
  const classification = [];
  for (const level of CLASSIFICATION_RANKS) {
    const ancestor = taxon.ancestors?.find((item) => item.rank === level.rank);
    if (ancestor) {
      classification.push({
        label: level.label,
        commonName: ancestor.preferred_common_name ?? null,
        scientificName: ancestor.name,
      });
    }
  }

  return {
    id: taxon.id,
    commonName: taxon.preferred_common_name ?? taxon.name,
    scientificName: taxon.name,
    iconicTaxon: taxon.iconic_taxon_name,
    description: removeHtmlTags(taxon.wikipedia_summary),
    conservationStatus: taxon.conservation_status?.status ?? null,
    worldObservations: taxon.observations_count,
    photos,
    classification,
    inaturalistUrl: `https://www.inaturalist.org/taxa/${taxon.id}`,
  };
}
