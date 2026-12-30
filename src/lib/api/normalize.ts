import type { Coin, CoinResult, HistoryPoint } from "../../types/market";

export function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>) : {};
}

export function number(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

export function string(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

export function webUrl(value: unknown): string | null {
  const url = string(value);
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : null;
  } catch {
    return null;
  }
}

export function validId(value: unknown): value is string {
  return typeof value === "string" && /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}$/.test(value);
}

export function normalizeResult(value: unknown): CoinResult | null {
  const row = record(value);
  const name = string(row.name);
  const symbol = string(row.symbol);
  if (!validId(row.id) || !name || !symbol) return null;
  return {
    id: row.id, name, symbol: symbol.toUpperCase(),
    image: webUrl(row.image ?? row.large ?? row.thumb),
    rank: number(row.market_cap_rank),
  };
}

export function normalizeCoin(value: unknown): Coin | null {
  const row = record(value);
  const identity = normalizeResult(row);
  if (!identity) return null;
  const sparkline = record(row.sparkline_in_7d).price;
  const updatedAt = string(row.last_updated);
  return {
    ...identity,
    price: number(row.current_price),
    change24h: number(row.price_change_percentage_24h),
    change7d: number(row.price_change_percentage_7d_in_currency),
    marketCap: number(row.market_cap),
    volume: number(row.total_volume),
    low: number(row.low_24h),
    high: number(row.high_24h),
    ath: number(row.ath),
    circulating: number(row.circulating_supply),
    max: number(row.max_supply),
    sparkline: Array.isArray(sparkline) && sparkline.every((point) => number(point) !== null) ? sparkline : [],
    updatedAt: updatedAt && Number.isFinite(Date.parse(updatedAt)) ? updatedAt : null,
  };
}

function series(value: unknown): Map<number, number> {
  const points = new Map<number, number>();
  if (!Array.isArray(value)) return points;
  for (const pair of value) {
    if (!Array.isArray(pair)) continue;
    const time = number(pair[0]);
    const measurement = number(pair[1]);
    if (time !== null && measurement !== null && time > 0) points.set(time, measurement);
  }
  return points;
}

export function normalizeHistory(value: unknown): HistoryPoint[] {
  const row = record(value);
  const volume = series(row.total_volumes);
  return [...series(row.prices)].sort(([a], [b]) => a - b)
    .map(([time, price]) => ({ time, price, volume: volume.get(time) ?? null }));
}
