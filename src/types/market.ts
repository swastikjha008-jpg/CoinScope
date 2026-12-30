export const currencies = ["usd", "eur", "inr"] as const;
export type Currency = (typeof currencies)[number];
export const ranges = ["24H", "7D", "30D", "90D", "1Y"] as const;
export type Range = (typeof ranges)[number];
export const rangeDays: Record<Range, number> = { "24H": 1, "7D": 7, "30D": 30, "90D": 90, "1Y": 365 };
export type Source = "coingecko" | "demo";

export interface CoinResult {
  id: string;
  name: string;
  symbol: string;
  image: string | null;
  rank: number | null;
}

export interface Coin extends CoinResult {
  price: number | null;
  change24h: number | null;
  change7d: number | null;
  marketCap: number | null;
  volume: number | null;
  low: number | null;
  high: number | null;
  ath: number | null;
  circulating: number | null;
  max: number | null;
  sparkline: number[];
  updatedAt: string | null;
}

export interface CoinDetails extends Coin {
  description: string;
  website: string | null;
}

export interface GlobalMarket {
  marketCap: number | null;
  volume: number | null;
  change24h: number | null;
  btc: number | null;
  eth: number | null;
  active: number | null;
}

export interface Market {
  coins: Coin[];
  global: GlobalMarket | null;
  updatedAt: string | null;
  source: Source;
}

export interface DailyMover extends CoinResult {
  price: number | null;
  change24h: number;
}

export interface DailyMovers {
  day: string;
  capturedAt: string;
  source: Source;
  universe: number;
  coins: DailyMover[];
  gain: DailyMover | null;
  loss: DailyMover | null;
}

export interface HistoryPoint {
  time: number;
  price: number;
  volume: number | null;
}

export type Sourced<T> = { data: T; source: Source };
