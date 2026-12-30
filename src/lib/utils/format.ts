import type { Currency } from "@/types/market";

const locale = "en-US";
const formats = new Map<string, Intl.NumberFormat>();

function format(value: number | null | undefined, key: string, options: Intl.NumberFormatOptions) {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  let formatter = formats.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, options);
    formats.set(key, formatter);
  }
  return formatter.format(value);
}

export function money(value: number | null | undefined, currency: Currency = "usd", compact = false) {
  const magnitude = Math.abs(value ?? 0);
  const precision = compact || magnitude === 0 ? 2 : magnitude < 0.000001 ? 12 : magnitude < 0.0001 ? 8 : magnitude < 1.01 ? 4 : 2;
  return format(value, currency + (compact ? "-compact" : precision), {
    style: "currency", currency, notation: compact ? "compact" : "standard",
    minimumFractionDigits: compact ? 0 : 2, maximumFractionDigits: precision,
  });
}

export function count(value: number | null | undefined, compact = false) {
  return format(value, compact ? "compact" : "integer", { notation: compact ? "compact" : "standard", maximumFractionDigits: compact ? 2 : 0 });
}

export function percent(value: number | null | undefined, signed = false) {
  return format(value == null ? value : value / 100, signed ? "signed" : "percent", {
    style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: signed ? "exceptZero" : "auto",
  });
}

export function changeTone(value: number | null | undefined) {
  return value == null || value === 0 ? "neutral" : value > 0 ? "up" : "down";
}

export function coinHref(id: string) {
  return "/coins/" + encodeURIComponent(id);
}
