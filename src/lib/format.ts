/** Uzbekistan number/currency formatting helpers. */

const nf = new Intl.NumberFormat("ru-RU");

export function formatNumber(value: number): string {
  return nf.format(Math.round(value)).replace(/\u00a0/g, " ");
}

export function formatSum(value: number): string {
  return `${formatNumber(value)} so'm`;
}

export function formatQty(value: number, unit = "dona"): string {
  const rounded = Math.round(value * 1000) / 1000;
  return `${nf.format(rounded).replace(/\u00a0/g, " ")} ${unit}`;
}

export function formatPercent(value: number): string {
  const sign = value > 0 ? "▲" : value < 0 ? "▼" : "•";
  return `${sign} ${Math.abs(value).toFixed(1)}%`;
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(iso));
}

export function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}
