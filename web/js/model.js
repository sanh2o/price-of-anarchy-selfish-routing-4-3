export function poaPoly(p) {
  const deg = Math.max(0.1, Number(p) || 1);
  const denom = 1 - deg * Math.pow(deg + 1, -(deg + 1) / deg);
  return 1 / Math.max(1e-6, denom);
}
export function anarchyTaxPct(p) {
  return (poaPoly(p) - 1) * 100;
}
