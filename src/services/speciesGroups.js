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

export function findGroupBySlug(slug) {
  return SPECIES_GROUPS.find((group) => group.slug === slug);
}

export function findGroupByIconicTaxon(iconicTaxon) {
  return SPECIES_GROUPS.find((group) => group.iconicTaxon === iconicTaxon);
}
