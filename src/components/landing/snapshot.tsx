"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMarket } from "@/hooks/use-market";
import { CoinIcon, Change } from "@/components/market/coin-ui";
import { Sparkline } from "@/components/charts/price-plot";
import { coinHref, money } from "@/lib/utils/format";
import type { Coin, Market } from "@/types/market";
import { useCurrency } from "@/hooks/use-market";

export function Snapshot({ initial }: { initial?: Market }) {
  const query = useMarket();
  const currency = useCurrency();
  const market = query.data ?? initial;
  const coins = market?.coins.slice(0, 4) ?? [];
  return (
    <section className="landing-snapshot wrap" aria-labelledby="snapshot-title">
      <div className="section-bar">
        <div><h2 id="snapshot-title">Market snapshot</h2><span className="snapshot-source"><i/>{market?.source === "demo" ? "Sample data" : market ? query.isError ? "Last available data" : "CoinGecko data" : query.isError ? "Data unavailable" : "Loading market data"}</span></div>
        <Link href="/markets">View all markets <ArrowUpRight size={15}/></Link>
      </div>
      {coins.length ? (
        <div className="snapshot-grid">
          {coins.map((coin: Coin) => (
            <Link className="snapshot-item" key={coin.id} href={coinHref(coin.id)}>
              <div className="snapshot-identity"><CoinIcon coin={coin} size={34}/><span><strong>{coin.name}</strong><small>{coin.symbol}</small></span></div>
              <div className="snapshot-numbers"><strong>{money(coin.price, query.data ? currency : "usd")}</strong><Change value={coin.change24h}/></div>
              <Sparkline points={coin.sparkline} negative={(coin.change7d ?? 0) < 0} width={75} height={30}/>
            </Link>
          ))}
        </div>
      ) : <div className="snapshot-placeholder" role="status">{query.isError ? query.error.message : "Fetching market prices…"}</div>}
    </section>
  );
}
