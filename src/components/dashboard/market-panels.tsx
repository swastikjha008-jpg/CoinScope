"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Activity, ArrowUpRight, ChartNoAxesCombined, CircleDollarSign, Layers3, TrendingUp } from "lucide-react";
import { CoinIcon, Change } from "@/components/market/coin-ui";
import { DataLoading } from "@/components/ui/data-state";
import { coinHref, count, money, percent } from "@/lib/utils/format";
import type { Coin, CoinResult, Currency, GlobalMarket, HistoryPoint, Range } from "@/types/market";

const VolumePlot = dynamic(() => import("@/components/charts/volume-plot").then((module) => module.VolumePlot), {
  loading: () => <DataLoading label="Loading volume chart"/>,
});

export function MarketStats({ global, currency }: { global: GlobalMarket | null; currency: Currency }) {
  const stats = [
    { title: "Market capitalization", value: money(global?.marketCap, currency, true), icon: CircleDollarSign, change: global?.change24h },
    { title: "24h trading volume", value: money(global?.volume, currency, true), icon: Activity },
    { title: "Bitcoin dominance", value: percent(global?.btc), icon: ChartNoAxesCombined },
    { title: "Active cryptocurrencies", value: count(global?.active), icon: Layers3 },
  ];
  return <div className="stat-grid">
    {stats.map(({ title, value, icon: Icon, change }) => <section className="panel stat-card" key={title}>
      <h2><Icon size={16}/>{title}</h2><div><strong>{value}</strong>{change != null ? <Change value={change} badge period="24h"/> : null}</div>
    </section>)}
  </div>;
}

export function Dominance({ global }: { global: GlobalMarket | null }) {
  const value = global?.btc;
  const bounded = Math.min(100, Math.max(0, value ?? 0));
  return <section className="panel dominance-panel">
    <h2>Market dominance</h2><p className="muted">Bitcoin’s share of total market cap</p>
    <div className="gauge" aria-label={"Bitcoin dominance " + percent(value)}>
      <svg viewBox="0 0 230 122" aria-hidden="true">
        <path d="M18 114a97 97 0 0 1 194 0" pathLength="100" fill="none" stroke="var(--grid)" strokeWidth="13" strokeLinecap="round"/>
        <path className="gauge-fill" d="M18 114a97 97 0 0 1 194 0" pathLength="100" fill="none" stroke="var(--chart)" strokeWidth="13" strokeLinecap="round" strokeDasharray={bounded + " 100"} opacity={bounded ? 1 : 0}/>
      </svg>
      <div><strong>{percent(value)}</strong><span>BTC dominance</span></div>
    </div>
    <div className="gauge-key"><span>0%</span><span>100%</span></div>
  </section>;
}

export function Distribution({ global }: { global: GlobalMarket | null }) {
  const btc = global?.btc;
  const eth = global?.eth;
  const groups = [
    { label: "Bitcoin", value: btc, color: "var(--chart)" },
    { label: "Ethereum", value: eth, color: "var(--lilac)" },
    { label: "Other", value: btc != null && eth != null ? Math.max(0, 100 - btc - eth) : null, color: "var(--dim)" },
  ];
  return <section className="panel insight-panel">
    <h2>Market distribution</h2><p className="muted">Share of total capitalization</p>
    <div className="distribution-bar" aria-hidden="true">{groups.map((group) => <span key={group.label} style={{ width: (group.value ?? 0) + "%", backgroundColor: group.color }}/>)}</div>
    <div className="distribution-key">{groups.map((group) => <div key={group.label}><i style={{ backgroundColor: group.color }}/><span>{group.label}</span><strong>{percent(group.value)}</strong></div>)}</div>
  </section>;
}

export function PriceRange({ coin, currency }: { coin: Coin; currency: Currency }) {
  const { low, high, price } = coin;
  const position = low != null && high != null && price != null && high !== low ? Math.max(0, Math.min(100, (price - low) / (high - low) * 100)) : null;
  return <section className="panel insight-panel price-range">
    <h2>24-hour price range</h2><p className="muted">{coin.name} · {currency.toUpperCase()}</p>
    <div className="range-current"><strong>{money(price, currency)}</strong><span>Current</span></div>
    <div className="range-track">{position !== null ? <i style={{ left: position + "%" }}/> : null}</div>
    <div className="range-values"><span><small>Low</small><strong>{money(low, currency)}</strong></span><span><small>High</small><strong>{money(high, currency)}</strong></span></div>
  </section>;
}

export function TradingVolume({ coin, range, points, currency }: { coin: Coin; range: Range; points: HistoryPoint[]; currency: Currency }) {
  return <section className="panel insight-panel trading-volume">
    <h2>Trading volume</h2><p className="muted">{coin.symbol} volume history · {range}</p>
    <div className="volume-number"><strong>{money(coin.volume, currency, true)}</strong><span>24h</span></div>
    <VolumePlot points={points} currency={currency}/>
  </section>;
}

export function Movers({ coins, trending }: { coins: Coin[]; trending: CoinResult[] }) {
  const gainer = coins.reduce<Coin | undefined>((top, coin) => coin.change24h != null && coin.change24h > (top?.change24h ?? 0) ? coin : top, undefined);
  const loser = coins.reduce<Coin | undefined>((bottom, coin) => coin.change24h != null && coin.change24h < (bottom?.change24h ?? 0) ? coin : bottom, undefined);
  return <>
    <section className="panel top-gainer">
      <h2><TrendingUp size={16}/> Top gainer <small>24h</small></h2>
      {gainer ? <Link href={coinHref(gainer.id)}><CoinIcon coin={gainer} size={36}/><strong>{gainer.name}</strong><Change value={gainer.change24h} badge/><ArrowUpRight size={16}/></Link>
        : <p className="muted">No positive moves in this market snapshot.</p>}
    </section>
    <section className="panel insight-panel movers-panel">
      <h2>Market movers</h2><p className="muted">Largest decline and trending coins</p>
      <div className="mover-list">
        {loser ? <Link href={coinHref(loser.id)}><CoinIcon coin={loser} size={27}/><strong>{loser.name}</strong><Change value={loser.change24h}/></Link> : null}
        {trending.filter((item) => item.id !== loser?.id).slice(0, 3).map((item) => {
          const data = coins.find((coin) => coin.id === item.id);
          return <Link href={coinHref(item.id)} key={item.id}><CoinIcon coin={item} size={27}/><strong>{item.name}</strong>{data ? <Change value={data.change24h}/> : <ArrowUpRight size={14}/>}</Link>;
        })}
        {!loser && !trending.length ? <p className="muted">Market movers are unavailable.</p> : null}
      </div>
    </section>
  </>;
}
