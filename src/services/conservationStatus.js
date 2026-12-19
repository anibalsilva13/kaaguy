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

export function getConservationLabel(code) {
  return CONSERVATION_LABELS[code?.toUpperCase()];
}
