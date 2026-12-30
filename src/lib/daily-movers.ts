import type { Coin, DailyMover, DailyMovers, Source } from "../types/market";

type MarketQuote = Pick<Coin, "id" | "name" | "symbol" | "image" | "rank" | "price" | "change24h">;

export const moverLimits = [10, 20, 50] as const;

export function utcDay(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function nextUtcDay(day: string) {
  return Date.parse(day + "T00:00:00.000Z") + 86_400_000;
}

export function buildDailyMovers(quotes: MarketQuote[], day: string, capturedAt: string, source: Source): DailyMovers {
  const ranked = quotes.flatMap(({ id, name, symbol, image, rank, price, change24h }): DailyMover[] =>
    typeof change24h === "number" && Number.isFinite(change24h) && change24h !== 0
      ? [{ id, name, symbol, image, rank, price, change24h }]
      : [],
  ).sort((a, b) => Math.abs(b.change24h) - Math.abs(a.change24h)
    || (a.rank ?? Infinity) - (b.rank ?? Infinity)
    || a.id.localeCompare(b.id));

  return {
    day,
    capturedAt,
    source,
    universe: quotes.length,
    coins: ranked.slice(0, moverLimits[2]),
    gain: ranked.find((coin) => coin.change24h > 0) ?? null,
    loss: ranked.find((coin) => coin.change24h < 0) ?? null,
  };
}
