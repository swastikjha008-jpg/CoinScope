"use client";

import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { useCurrency, useWatchlist, useWatchMarket } from "@/hooks/use-market";
import { DataError, DataLoading } from "@/components/ui/data-state";
import { MarketTable } from "./market-table";

export function Watchlist() {
  const ids = useWatchlist();
  const query = useWatchMarket(ids);
  const currency = useCurrency();
  const missing = ids.filter((id) => !query.data?.coins.some((coin) => coin.id === id));
  return (
    <>
      <div className="workspace-heading">
        <div><h1>Watchlist</h1><p>Keep the cryptocurrencies you follow in one place.</p></div>
        {ids.length ? <Link className="button secondary compact" href="/markets">Find coins <ArrowUpRight size={17}/></Link> : null}
      </div>
      {!ids.length ? <section className="panel empty-watchlist">
        <div><Star size={31}/></div><h2>Your watchlist is empty</h2><p>Star coins in the market table or on a coin page to follow their prices here.</p>
        <Link className="button primary" href="/markets#market-list">Browse markets <ArrowUpRight size={17}/></Link>
      </section> : null}
      {ids.length && query.isPending ? <DataLoading label="Loading your watchlist"/> : null}
      {ids.length && query.isError ? <DataError message={query.error.message} retry={() => { void query.refetch(); }}/> : null}
      {ids.length && query.data ? <MarketTable coins={query.data.coins} currency={currency} watching/> : null}
      {ids.length && query.data && missing.length ? <p className="watchlist-unavailable" role="status">Price data unavailable for {missing.length} saved {missing.length === 1 ? "coin" : "coins"}.</p> : null}
    </>
  );
}
