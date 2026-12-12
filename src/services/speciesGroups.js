// Grupos de especies que ofrece la app.
// "slug" es el texto que aparece en la URL (por ejemplo, /explorar?grupo=aves) e
// "iconicTaxon" es el nombre del grupo que entiende la API de iNaturalist.
export const SPECIES_GROUPS = [
  { slug: 'aves', label: 'Aves', iconicTaxon: 'Aves' },
  { slug: 'mamiferos', label: 'Mamíferos', iconicTaxon: 'Mammalia' },
  { slug: 'reptiles', label: 'Reptiles', iconicTaxon: 'Reptilia' },
  { slug: 'anfibios', label: 'Anfibios', iconicTaxon: 'Amphibia' },
  { slug: 'peces', label: 'Peces', iconicTaxon: 'Actinopterygii' },
  { slug: 'insectos', label: 'Insectos', iconicTaxon: 'Insecta' },
  { slug: 'plantas', label: 'Plantas', iconicTaxon: 'Plantae' },
  { slug: 'hongos', label: 'Hongos', iconicTaxon: 'Fungi' },
];

// Devuelve el grupo que corresponde a un slug, o undefined si no existe.
export function findGroupBySlug(slug) {
  return SPECIES_GROUPS.find((group) => group.slug === slug);
}

// Devuelve el grupo a partir del nombre que usa la API (por ejemplo, "Mammalia").
export function findGroupByIconicTaxon(iconicTaxon) {
  return SPECIES_GROUPS.find((group) => group.iconicTaxon === iconicTaxon);
}
