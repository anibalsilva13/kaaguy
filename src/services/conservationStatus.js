// Categorías de la Lista Roja de la UICN (Unión Internacional para la Conservación de la
// Naturaleza), con su nombre en español. La API devuelve solo el código (por ejemplo, "NT").
const CONSERVATION_LABELS = {
  LC: 'Preocupación menor',
  NT: 'Casi amenazada',
  VU: 'Vulnerable',
  EN: 'En peligro',
  CR: 'En peligro crítico',
  EW: 'Extinta en estado silvestre',
  EX: 'Extinta',
  DD: 'Datos insuficientes',
};

// Devuelve el nombre en español de la categoría, o null si el código no es de la UICN.
export function getConservationLabel(code) {
  return CONSERVATION_LABELS[code?.toUpperCase()] ?? null;
}
