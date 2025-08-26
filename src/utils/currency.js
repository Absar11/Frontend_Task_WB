export function formatCurrency(num) {
  const n = Number(num) || 0;
  // keep two decimals
  return `$${n.toFixed(2)}`;
}
