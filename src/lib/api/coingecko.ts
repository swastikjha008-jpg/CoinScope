import "server-only";

import { unstable_cache } from "next/cache";
import { rangeDays, type CoinDetails, type CoinResult, type Currency, type Market, type Range } from "@/types/market";
import { buildDailyMovers } from "@/lib/daily-movers";
import { normalizeCoin, normalizeHistory, normalizeResult, number, record, string, webUrl } from "./normalize";

export class MarketError extends Error {
  constructor(readonly status: number) {
    super(status === 429 ? "CoinGecko is rate limited. Try again in a few minutes."
      : status === 404 ? "This cryptocurrency could not be found."
      : "CoinGecko is temporarily unavailable.");
  }
}

export function isDemo() {
  return process.env.COINSCOPE_DEMO === "1" || !process.env.COINGECKO_API_KEY;
}

async function request(path: string, params: Record<string, string> = {}, revalidate = 180): Promise<unknown> {
  const url = new URL("https://api.coingecko.com/api/v3" + path);
  url.search = new URLSearchParams(params).toString();
  const result = await fetch(url, {
    headers: { Accept: "application/json", "x-cg-demo-api-key": process.env.COINGECKO_API_KEY ?? "" },
    next: { revalidate },
    signal: AbortSignal.timeout(8500),
  });
  if (!result.ok) throw new MarketError(result.status);
  return result.json();
}

async function marketCoins(currency: Currency, ids: string[], detail: "market" | "daily") {
  const rows = await request("/coins/markets", {
    vs_currency: currency, order: "market_cap_desc", per_page: ids.length ? "250" : "100", page: "1",
    ...(detail === "market" ? { sparkline: "true", price_change_percentage: "7d" } : {}),
    ...(ids.length ? { ids: [...ids].sort().join(",") } : {}),
  }, detail === "daily" ? 0 : 180);
  if (!Array.isArray(rows)) throw new MarketError(502);
  return rows.flatMap((row) => {
    const coin = normalizeCoin(row);
    return coin ? [coin] : [];
  });
}

// The UTC date is part of the cache key. A new date never reuses yesterday's snapshot.
export const dailyMovers = unstable_cache(async (currency: Currency, day: string) => {
  const coins = await marketCoins(currency, [], "daily");
  return buildDailyMovers(coins, day, new Date().toISOString(), "coingecko");
}, ["coinscope-daily-movers-v1"], { revalidate: 172_800 });

export async function market(currency: Currency, ids: string[] = []): Promise<Market> {
  const [coins, global] = await Promise.all([
    marketCoins(currency, ids, "market"),
    ids.length ? null : request("/global", {}, 300).catch(() => null),
  ]);
  const stats = record(record(global).data);
  const dominance = record(stats.market_cap_percentage);
  const updated = coins.reduce<string | null>((latest, coin) =>
    coin.updatedAt && (!latest || Date.parse(coin.updatedAt) > Date.parse(latest)) ? coin.updatedAt : latest, null);
  return {
    coins, source: "coingecko", updatedAt: updated,
    global: global ? {
      marketCap: number(record(stats.total_market_cap)[currency]),
      volume: number(record(stats.total_volume)[currency]),
      change24h: currency === "usd" ? number(stats.market_cap_change_percentage_24h_usd) : null,
      btc: number(dominance.btc), eth: number(dominance.eth), active: number(stats.active_cryptocurrencies),
    } : null,
  };
}

export async function coinDetails(id: string, currency: Currency): Promise<CoinDetails> {
  const row = record(await request("/coins/" + encodeURIComponent(id), {
    localization: "false", tickers: "false", market_data: "true",
    community_data: "false", developer_data: "false", sparkline: "false",
  }, 300));
  const data = record(row.market_data);
  const prices = (key: string) => record(data[key])[currency];
  const coin = normalizeCoin({
    ...row,
    image: record(row.image).large,
    last_updated: data.last_updated ?? row.last_updated,
    current_price: prices("current_price"),
    price_change_percentage_24h: prices("price_change_percentage_24h_in_currency"),
    price_change_percentage_7d_in_currency: prices("price_change_percentage_7d_in_currency"),
    market_cap: prices("market_cap"), total_volume: prices("total_volume"),
    high_24h: prices("high_24h"), low_24h: prices("low_24h"), ath: prices("ath"),
    circulating_supply: data.circulating_supply, max_supply: data.max_supply,
  });
  if (!coin) throw new MarketError(502);
  const sites = record(row.links).homepage;
  const description = string(record(row.description).en)?.replace(/<[^>]*>/g, "").replace(/\s+/g, " ") ?? "";
  const sentences = description.match(/[^.!?]+[.!?]+(?:\s|$)/g);
  return {
    ...coin,
    description: (sentences?.slice(0, 3).join(" ").trim() || description).slice(0, 650),
    website: Array.isArray(sites) ? sites.map(webUrl).find(Boolean) ?? null : null,
  };
}

export async function coinHistory(id: string, currency: Currency, range: Range) {
  return normalizeHistory(await request("/coins/" + encodeURIComponent(id) + "/market_chart", {
    vs_currency: currency, days: String(rangeDays[range]), precision: "full",
  }, range === "24H" ? 180 : 600));
}

export async function coinSearch(term: string) {
  const rows = record(await request("/search", { query: term }, 300)).coins;
  return Array.isArray(rows) ? rows.slice(0, 12).map(normalizeResult).filter((item): item is CoinResult => !!item) : [];
}

export async function trending() {
  const rows = record(await request("/search/trending", {}, 600)).coins;
  return Array.isArray(rows) ? rows.slice(0, 6).map((row) => normalizeResult(record(row).item))
    .filter((item): item is CoinResult => !!item) : [];
}
