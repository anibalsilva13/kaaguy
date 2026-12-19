const BASE_URL = 'https://api.inaturalist.org/v1';
const PARAGUAY_ID = 7254;
const PARAGUAY_FILTERS = `place_id=${PARAGUAY_ID}&preferred_place_id=${PARAGUAY_ID}&locale=es&quality_grade=research`;

export const endpoints = {
  speciesList: ({ iconicTaxon, query, page = 1, perPage }) => {
    let url = `${BASE_URL}/observations/species_counts?${PARAGUAY_FILTERS}&per_page=${perPage}&page=${page}`;

    if (iconicTaxon) {
      url += `&iconic_taxa=${iconicTaxon}`;
    }

    if (query) {
      url += `&taxon_name=${encodeURIComponent(query)}`;
    }

    return url;
  },

  speciesDetail: (id) => `${BASE_URL}/taxa/${id}?locale=es&preferred_place_id=${PARAGUAY_ID}`,

  // Solo se muestra el total: con per_page=0 la API no envía las observaciones.
  paraguayObservations: (id) =>
    `${BASE_URL}/observations?taxon_id=${id}&place_id=${PARAGUAY_ID}&quality_grade=research&per_page=0`,

  groupCounts: () =>
    `${BASE_URL}/observations/iconic_taxa_species_counts?place_id=${PARAGUAY_ID}&quality_grade=research`,
};

const CLASSIFICATION_RANKS = [
  { rank: 'kingdom', label: 'Reino' },
  { rank: 'class', label: 'Clase' },
  { rank: 'order', label: 'Orden' },
  { rank: 'family', label: 'Familia' },
];

// Las fotos sin license_code tienen todos los derechos reservados y no se pueden reutilizar.
function hasFreeLicense(photo) {
  return Boolean(photo?.license_code);
}

function removeHtmlTags(text) {
  return text ? text.replace(/<[^>]+>/g, '').trim() : '';
}

export function toSpeciesSummary({ count, taxon }) {
  const photo = hasFreeLicense(taxon.default_photo) ? taxon.default_photo : null;

  return {
    id: taxon.id,
    commonName: taxon.preferred_common_name ?? taxon.name,
    scientificName: taxon.name,
    photoUrl: photo?.medium_url,
    photoCredit: photo?.attribution,
    observationsCount: count,
  };
}

export function toSpeciesDetail(taxon) {
  const photos = [];
  for (const { photo } of taxon.taxon_photos ?? []) {
    if (hasFreeLicense(photo)) {
      photos.push({
        id: photo.id,
        url: photo.large_url,
        mediumUrl: photo.medium_url,
        thumbnailUrl: photo.small_url,
        credit: photo.attribution,
      });
    }
  }

  const classification = [];
  for (const { rank, label } of CLASSIFICATION_RANKS) {
    const ancestor = taxon.ancestors?.find((item) => item.rank === rank);
    if (ancestor) {
      classification.push({
        label,
        commonName: ancestor.preferred_common_name,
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
    conservationStatus: taxon.conservation_status?.status,
    worldObservations: taxon.observations_count,
    photos,
    classification,
    inaturalistUrl: `https://www.inaturalist.org/taxa/${taxon.id}`,
  };
}
