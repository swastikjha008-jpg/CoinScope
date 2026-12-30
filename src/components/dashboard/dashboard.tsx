"use client";

import { useState } from "react";
import { Activity, ArrowDown } from "lucide-react";
import { MarketTable } from "@/components/market/market-table";
import { useCurrency, useHistory, useMarket, useTrending } from "@/hooks/use-market";
import { DataError, DataLoading } from "@/components/ui/data-state";
import { Dominance, Distribution, MarketStats, Movers, PriceRange, TradingVolume } from "./market-panels";
import { PricePanel } from "./price-panel";
import type { Range } from "@/types/market";

const featuredIds = ["bitcoin", "ethereum", "solana"];

export function Dashboard() {
  const query = useMarket();
  const trending = useTrending();
  const currency = useCurrency();
  const [id, setId] = useState("bitcoin");
  const [range, setRange] = useState<Range>("7D");
  const market = query.data;
  const coins = market?.coins ?? [];
  const featured = featuredIds.flatMap((key) => coins.filter((coin) => coin.id === key));
  const coin = coins.find((item) => item.id === id) ?? featured[0] ?? coins[0];
  const chart = useHistory(coin?.id ?? "", range);
  const global = market?.global ?? null;

  return (
    <>
      <div className="workspace-heading">
        <div><h1>Market overview</h1><p>Follow crypto prices, trading activity and market movements.</p></div>
        {coins.length ? <a className="button secondary compact" href="#market-list">Browse markets <ArrowDown size={15}/></a> : null}
      </div>
      {query.isPending ? <DataLoading/> : null}
      {query.isError ? <DataError message={(market ? "Showing the last available data. " : "") + query.error.message} retry={() => { void query.refetch(); }}/> : null}
      {market ? <>
        <MarketStats global={global} currency={currency}/>
        <div className="market-bento">
          {coin ? <PricePanel coin={coin} points={chart.data?.data} currency={currency} range={range} onRange={setRange}
            loading={chart.isPending} error={chart.isError && !chart.data ? chart.error.message : undefined}
            retry={() => { void chart.refetch(); }} featured={featured} onCoin={setId}/> : <section className="panel panel-empty"><Activity size={22}/> Coin prices are unavailable.</section>}
          <Dominance global={global}/>
          <Movers coins={coins} trending={trending.data?.data ?? []}/>
          <Distribution global={global}/>
          {coin ? <PriceRange coin={coin} currency={currency}/> : null}
          {coin ? <TradingVolume coin={coin} range={range} points={chart.data?.data ?? []} currency={currency}/> : null}
        </div>
        <div id="market-list"><MarketTable coins={coins} currency={currency}/></div>
      </> : null}
    </>
  );
}
