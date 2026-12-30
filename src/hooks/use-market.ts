"use client";

import { useQuery } from "@tanstack/react-query";
import { useSyncExternalStore } from "react";
import { nextUtcDay } from "@/lib/daily-movers";
import { currencies, type CoinDetails, type CoinResult, type Currency, type DailyMovers, type HistoryPoint, type Market, type Range, type Sourced } from "@/types/market";

const minute = 60_000;

async function get<T>(signal: AbortSignal, params: Record<string, string>): Promise<T> {
  const result = await fetch("/api/market?" + new URLSearchParams(params), { signal });
  const data = await result.json();
  if (!result.ok) throw new Error(data.error ?? "Market data is temporarily unavailable.");
  return data as T;
}

const emptyWatchlist: string[] = [];
let watchlist = emptyWatchlist;
let rawWatchlist: string | null | undefined;
const watchKey = "coinscope.watchlist.v1";
const currencyKey = "coinscope.currency.v1";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("coinscope:preferences", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("coinscope:preferences", callback);
  };
}

function read(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
    window.dispatchEvent(new Event("coinscope:preferences"));
  } catch { /* The browser may block persistence. */ }
}

function getWatchlist() {
  const raw = read(watchKey);
  if (raw !== rawWatchlist) {
    rawWatchlist = raw;
    try {
      const data: unknown = raw ? JSON.parse(raw) : [];
      watchlist = Array.isArray(data) ? [...new Set(data.filter((id): id is string => typeof id === "string" && /^[a-z0-9][a-z0-9_.-]{0,127}$/i.test(id)))].slice(0, 250) : emptyWatchlist;
    } catch { watchlist = emptyWatchlist; }
  }
  return watchlist;
}

export function useWatchlist() {
  return useSyncExternalStore(subscribe, getWatchlist, () => emptyWatchlist);
}

export function toggleWatch(id: string) {
  const current = getWatchlist();
  const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id].slice(-250);
  write(watchKey, JSON.stringify(next));
}

function getCurrency(): Currency {
  const saved = read(currencyKey) as Currency;
  return currencies.includes(saved) ? saved : "usd";
}

export function useCurrency() {
  return useSyncExternalStore(subscribe, getCurrency, () => "usd" as Currency);
}

export function setCurrency(currency: Currency) {
  write(currencyKey, currency);
}

export function useMarket() {
  const currency = useCurrency();
  return useQuery({
    queryKey: ["market", currency],
    queryFn: ({ signal }) => get<Market>(signal, { currency }),
    staleTime: 3 * minute,
    refetchInterval: (query) => query.state.data?.source === "demo" ? false : 5 * minute,
  });
}

export function useWatchMarket(ids: string[]) {
  const currency = useCurrency();
  const list = [...ids].sort().join(",");
  return useQuery({
    queryKey: ["watched", currency, list],
    queryFn: ({ signal }) => get<Market>(signal, { currency, ids: list }),
    staleTime: 3 * minute,
    enabled: Boolean(list),
  });
}

export function useDailyMovers(currency: Currency) {
  return useQuery({
    queryKey: ["daily-movers", currency],
    queryFn: ({ signal }) => get<DailyMovers>(signal, { view: "daily-movers", currency }),
    staleTime: ({ state }) => state.data ? Math.max(0, nextUtcDay(state.data.day) - state.dataUpdatedAt) : 0,
    refetchOnWindowFocus: true,
    refetchInterval: ({ state }) => {
      if (!state.data) return false;
      const remaining = nextUtcDay(state.data.day) - Date.now();
      return remaining > 0 ? remaining : minute;
    },
  });
}

export function useCoin(id: string) {
  const currency = useCurrency();
  return useQuery({
    queryKey: ["coin", id, currency],
    queryFn: ({ signal }) => get<Sourced<CoinDetails>>(signal, { view: "coin", currency, id }),
    staleTime: 5 * minute,
  });
}

export function useHistory(id: string, range: Range) {
  const currency = useCurrency();
  return useQuery({
    queryKey: ["history", id, range, currency],
    queryFn: ({ signal }) => get<Sourced<HistoryPoint[]>>(signal, { view: "history", currency, id, range }),
    staleTime: range === "24H" ? 3 * minute : 10 * minute,
    enabled: Boolean(id),
  });
}

export function useSearch(term: string, open: boolean) {
  return useQuery({
    queryKey: ["coin-search", term],
    queryFn: ({ signal }) => get<Sourced<CoinResult[]>>(signal, { view: "search", q: term }),
    staleTime: 5 * minute,
    enabled: open && term.length >= 2,
  });
}

export function useTrending() {
  return useQuery({
    queryKey: ["trending"],
    queryFn: ({ signal }) => get<Sourced<CoinResult[]>>(signal, { view: "trending" }),
    staleTime: 10 * minute,
  });
}
