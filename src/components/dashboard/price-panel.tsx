"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PricePlot } from "@/components/charts/price-plot";
import { DataError, DataLoading } from "@/components/ui/data-state";
import { Change, CoinIcon } from "@/components/market/coin-ui";
import { coinHref, money } from "@/lib/utils/format";
import { ranges, type Coin, type Currency, type HistoryPoint, type Range } from "@/types/market";

export function PricePanel({ coin, points, currency, range, onRange, loading, error, retry, featured, onCoin, detail = false }: {
  coin: Coin; points: HistoryPoint[] | undefined; currency: Currency; range: Range; onRange: (range: Range) => void;
  loading: boolean; error?: string; retry: () => void; featured?: Coin[]; onCoin?: (id: string) => void; detail?: boolean;
}) {
  return (
    <section className={"panel price-panel" + (detail ? " detail-price-panel" : "")} aria-label={coin.name + " price history"}>
      <div className="price-panel-top">
        {detail ? <h2>Price history</h2> : <div className="price-coin"><CoinIcon coin={coin} size={38}/><div><strong>{coin.name}</strong><span>{coin.symbol} / {currency.toUpperCase()}</span></div></div>}
        <div className="range-control" aria-label="Price chart time range">
          {ranges.map((value) => <button key={value} type="button" aria-pressed={value === range} onClick={() => onRange(value)}>{value}</button>)}
        </div>
      </div>
      {!detail ? <div className="chart-quote"><strong>{money(coin.price, currency)}</strong><Change value={coin.change24h} badge period="24h"/></div> : null}
      {loading ? <DataLoading label="Loading chart history"/> : error ? <DataError message={error} retry={retry}/> :
        <PricePlot key={coin.id + range + currency} points={points ?? []} currency={currency} range={range} label={coin.name + " price history"}/>}
      {featured && onCoin ? <div className="featured-coins" aria-label="Featured cryptocurrencies">
        {featured.map((item) => <button key={item.id} type="button" aria-pressed={item.id === coin.id} onClick={() => onCoin(item.id)}>
          <CoinIcon coin={item} size={28}/><span><strong>{item.symbol}</strong><small>{money(item.price, currency)}</small></span><Change value={item.change24h}/>
          <span className="sr-only">Select {item.name}</span>
        </button>)}
        <Link className="icon-button featured-link" href={coinHref(coin.id)} title={"Open " + coin.name + " details"} aria-label={"Open " + coin.name + " details"}><ArrowUpRight size={20}/></Link>
      </div> : null}
    </section>
  );
}
