export function formatPKR(amount) {
  return `PKR ${Number(amount).toLocaleString('en-PK')}`;
}

export function calculateDiscountPercent(originalPrice, price) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
