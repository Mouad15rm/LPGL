export function formatCurrency(value) {
  return new Intl.NumberFormat("fr-MA", {
    maximumFractionDigits: 0,
  }).format(Number(value));
}

export function formatDuration(value) {
  return `${Number(value)} mois`;
}
