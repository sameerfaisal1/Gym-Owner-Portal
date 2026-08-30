/** Formats a number as PKR (or the gym's currency) for fees and revenue. */
export function formatCurrency(amount, currency = "PKR") {
  const value = Number(amount) || 0;
  try {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${currency} ${value.toLocaleString()}`;
  }
}
