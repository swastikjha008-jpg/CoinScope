"use client";

import Link from "next/link";
import { ArrowDown, ArrowDownUp, ArrowUp, ChevronLeft, ChevronRight, Search, Star } from "lucide-react";
import { useState } from "react";
import { Change, CoinIcon, WatchButton } from "./coin-ui";
import { Sparkline } from "@/components/charts/price-plot";
import { useWatchlist } from "@/hooks/use-market";
import { coinHref, money } from "@/lib/utils/format";
import type { Coin, Currency } from "@/types/market";

type SortKey = "rank" | "name" | "price" | "change24h" | "change7d" | "marketCap" | "volume";
const columns: { key: SortKey; label: string; style?: string }[] = [
  { key: "rank", label: "#", style: "rank-column" }, { key: "name", label: "Cryptocurrency", style: "coin-column" },
  { key: "price", label: "Price" }, { key: "change24h", label: "24h" },
  { key: "change7d", label: "7d", style: "column-7d" }, { key: "marketCap", label: "Market cap", style: "column-cap" },
  { key: "volume", label: "24h volume", style: "column-volume" },
];
const filters = ["All coins", "Gainers", "Losers", "Watchlist"] as const;
type Filter = (typeof filters)[number];
const pageSize = 10;

export function MarketTable({ coins, currency, watching = false }: { coins: Coin[]; currency: Currency; watching?: boolean }) {
  const watchlist = useWatchlist();
  const [sort, setSort] = useState<{ key: SortKey; direction: "asc" | "desc" }>({ key: "rank", direction: "asc" });
  const [filter, setFilter] = useState<Filter>("All coins");
  const [search, setSearch] = useState("");
  const [requestedPage, setPage] = useState(1);
  const saved = new Set(watchlist);
  const term = search.trim().toLowerCase();
  const results = coins.filter((coin) => {
    if (term && !coin.name.toLowerCase().includes(term) && !coin.symbol.toLowerCase().includes(term)) return false;
    if (filter === "Watchlist") return saved.has(coin.id);
    if (filter === "Gainers") return (coin.change24h ?? 0) > 0;
    if (filter === "Losers") return (coin.change24h ?? 0) < 0;
    return true;
  }).sort((a, b) => {
    const first = a[sort.key];
    const second = b[sort.key];
    if (first == null) return second == null ? 0 : 1;
    if (second == null) return -1;
    const delta = typeof first === "string" && typeof second === "string" ? first.localeCompare(second) : Number(first) - Number(second);
    return sort.direction === "asc" ? delta : -delta;
  });
  const maxPage = Math.max(1, Math.ceil(results.length / pageSize));
  const page = Math.min(requestedPage, maxPage);
  const start = (page - 1) * pageSize;
  const visible = results.slice(start, start + pageSize);

  return (
    <section className="panel market-table" aria-labelledby="table-title">
      <div className="market-table-top">
        <div><h2 id="table-title">{watching ? "Saved cryptocurrencies" : "Cryptocurrency markets"}</h2><p>{watching ? "Prices and performance for your saved coins." : "Explore the largest cryptocurrencies by market cap."}</p></div>
        <label className="table-search"><Search size={16}/><input placeholder="Filter coins…" aria-label="Filter table by coin name or symbol" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }}/></label>
      </div>
      {!watching ? <div className="table-filters" aria-label="Filter market performance">
        {filters.map((label) => <button type="button" key={label} aria-pressed={filter === label} onClick={() => { setFilter(label); setPage(1); }}>{label === "Watchlist" ? <Star size={14}/> : null}{label}</button>)}
      </div> : null}
      <table>
        <thead><tr>
          <th scope="col" className="star-column"><span className="sr-only">Watchlist</span></th>
          {columns.map(({ key, label, style }) => {
            const Icon = sort.key === key ? sort.direction === "asc" ? ArrowUp : ArrowDown : ArrowDownUp;
            return <th scope="col" key={key} className={style} aria-sort={sort.key === key ? sort.direction === "asc" ? "ascending" : "descending" : undefined}>
              <button type="button" onClick={() => { setSort((current) => ({ key, direction: current.key === key ? current.direction === "asc" ? "desc" : "asc" : key === "rank" || key === "name" ? "asc" : "desc" })); setPage(1); }}>
                {label}<Icon size={12}/>
              </button>
            </th>;
          })}
          <th scope="col" className="column-spark">Last 7 days</th>
        </tr></thead>
        <tbody>
          {visible.map((coin) => <tr key={coin.id}>
            <td className="star-column"><WatchButton coin={coin}/></td>
            <td className="rank-column mono">{coin.rank ?? "—"}</td>
            <td className="coin-column"><Link href={coinHref(coin.id)} className="table-coin"><CoinIcon coin={coin} size={31}/><span><strong>{coin.name}</strong><small>{coin.symbol}</small></span></Link></td>
            <td className="mono table-price">{money(coin.price, currency)}</td>
            <td><Change value={coin.change24h}/></td>
            <td className="column-7d"><Change value={coin.change7d}/></td>
            <td className="column-cap mono">{money(coin.marketCap, currency, true)}</td>
            <td className="column-volume mono">{money(coin.volume, currency, true)}</td>
            <td className="column-spark"><Sparkline points={coin.sparkline} negative={(coin.change7d ?? 0) < 0}/></td>
          </tr>)}
        </tbody>
      </table>
      {!visible.length ? <p className="table-empty" role="status">{filter === "Watchlist" && !saved.size ? "Star a coin to add it to your watchlist." : "No coins match this view."}</p> : null}
      <div className="pagination">
        <span>{results.length > 1 ? (start + 1) + "–" + Math.min(start + pageSize, results.length) + " of " + results.length + " coins" : results.length === 1 ? "1 coin" : "0 coins"}</span>
        <div><button className="icon-button" type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)}><ChevronLeft size={17}/></button>
          <span className="mono">{page} / {maxPage}</span>
          <button className="icon-button" type="button" aria-label="Next page" disabled={page === maxPage} onClick={() => setPage(page + 1)}><ChevronRight size={17}/></button></div>
      </div>
    </section>
  );
}
