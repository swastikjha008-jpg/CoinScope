"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Change, CoinIcon, WatchButton } from "./coin-ui";
import { PricePanel } from "@/components/dashboard/price-panel";
import { PriceRange, TradingVolume } from "@/components/dashboard/market-panels";
import { DataError, DataLoading } from "@/components/ui/data-state";
import { useCoin, useCurrency, useHistory } from "@/hooks/use-market";
import { count, money } from "@/lib/utils/format";
import type { Range } from "@/types/market";

export function CoinDetails({ id }: { id: string }) {
  const coinQuery = useCoin(id);
  const currency = useCurrency();
  const [range, setRange] = useState<Range>("7D");
  const history = useHistory(id, range);
  const coin = coinQuery.data?.data;

  return (
    <>
      <Link href="/markets" className="back-link"><ArrowLeft size={16}/> All markets</Link>
      {coinQuery.isPending ? <DataLoading label="Loading coin details"/> : null}
      {coinQuery.isError ? <DataError message={coinQuery.error.message} retry={() => { void coinQuery.refetch(); }}/> : null}
      {coin ? <>
        <div className="workspace-heading detail-heading">
          <div className="detail-identity"><CoinIcon coin={coin} size={55}/>
            <div><div className="detail-title"><h1>{coin.name}</h1><span>{coin.symbol}</span>{coin.rank != null ? <span className="data-tag">Rank #{coin.rank}</span> : null}</div>
              <div className="detail-quote"><strong>{money(coin.price, currency)}</strong><Change value={coin.change24h} badge period="24h"/></div></div>
          </div>
          <WatchButton coin={coin} expanded/>
        </div>
        <div className="detail-grid">
          <PricePanel detail coin={coin} points={history.data?.data} currency={currency} range={range} onRange={setRange}
            loading={history.isPending} error={history.isError && !history.data ? history.error.message : undefined}
            retry={() => { void history.refetch(); }}/>
          <section className="panel coin-stats"><h2>Market statistics</h2>
            <dl>{[
              ["Market cap", money(coin.marketCap, currency, true)],
              ["24h trading volume", money(coin.volume, currency, true)],
              ["Circulating supply", count(coin.circulating, true)],
              ["Maximum supply", count(coin.max, true)],
              ["All-time high", money(coin.ath, currency)],
              ["24h high", money(coin.high, currency)],
              ["24h low", money(coin.low, currency)],
            ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </section>
          <TradingVolume coin={coin} range={range} points={history.data?.data ?? []} currency={currency}/>
          <PriceRange coin={coin} currency={currency}/>
        </div>
        {coin.description || coin.website ? <section className="panel about-coin">
          <h2>About {coin.name}</h2>{coin.description ? <p>{coin.description}</p> : null}
          {coin.website ? <a href={coin.website} target="_blank" rel="noreferrer" className="back-link">Official website <ArrowUpRight size={15}/></a> : null}
        </section> : null}
      </> : null}
    </>
  );
}
