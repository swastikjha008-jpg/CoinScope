"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { useCurrency, useDailyMovers } from "@/hooks/use-market";
import { moverLimits } from "@/lib/daily-movers";
import { coinHref, money } from "@/lib/utils/format";
import type { DailyMover } from "@/types/market";
import { Change, CoinIcon } from "@/components/market/coin-ui";
import { MovementBar } from "@/components/market/movement-bar";
import { DataError, DataLoading } from "@/components/ui/data-state";

const dateFormat = new Intl.DateTimeFormat("en", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});
const timeFormat = new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "UTC" });

function Leader({ coin, negative = false }: { coin: DailyMover | null; negative?: boolean }) {
  const Icon = negative ? ArrowDownRight : ArrowUpRight;
  return (
    <div className="panel movers-leader">
      <div className="movers-leader-label"><Icon size={16} className={negative ? "down" : "up"}/>{negative ? "Biggest fall" : "Biggest rise"}</div>
      {coin ? <Link href={coinHref(coin.id)} className="movers-leader-coin">
        <CoinIcon coin={coin} size={31}/><span><strong>{coin.name}</strong><small>{coin.symbol}</small></span>
        <Change value={coin.change24h} badge/>
      </Link> : <p className="muted">No {negative ? "losses" : "gains"} in this snapshot.</p>}
    </div>
  );
}

export function DailyMovers() {
  const currency = useCurrency();
  const query = useDailyMovers(currency);
  const [limit, setLimit] = useState<(typeof moverLimits)[number]>(10);
  const snapshot = query.data;
  const rows = snapshot?.coins.slice(0, limit) ?? [];
  const max = Math.abs(snapshot?.coins[0]?.change24h ?? 0);

  return (
    <>
      <div className="workspace-heading movers-heading">
        <div><h1>Daily movers</h1><p>The biggest crypto price swings over 24 hours.</p></div>
        {snapshot ? <div className="movers-date"><CalendarDays size={17} aria-hidden="true"/>
          <time dateTime={snapshot.day}>{dateFormat.format(new Date(snapshot.day))}</time>
        </div> : null}
      </div>
      {query.isPending ? <DataLoading label="Loading daily movers"/> : null}
      {query.isError ? <DataError message={(snapshot ? "Showing the last snapshot. " : "") + query.error.message} retry={() => { void query.refetch(); }}/> : null}
      {snapshot ? (
        <>
          <div className="movers-summary">
            <Leader coin={snapshot.gain}/>
            <Leader coin={snapshot.loss} negative/>
          </div>
          <section className="panel movers-board" aria-labelledby="movers-board-title">
            <div className="movers-board-header">
              <div><h2 id="movers-board-title">24-hour ranking</h2><p>Ranked by the size of the move among the top {snapshot.universe} coins by market cap.</p></div>
              <div className="range-control movers-limit" role="group" aria-label="Number of results">
                {moverLimits.map((count) => (
                  <button type="button" key={count} onClick={() => setLimit(count)} aria-pressed={limit === count}>Top {count}</button>
                ))}
              </div>
            </div>
            {rows.length ? (
              <table className="movers-table">
                <thead><tr><th scope="col">#</th><th scope="col">Coin</th><th scope="col">Price</th><th scope="col" className="movers-chart-column">Move</th><th scope="col">24h change</th></tr></thead>
                <tbody>
                  {rows.map((coin, index) => (
                    <tr key={coin.id}>
                      <td className="mono">{index + 1}</td>
                      <td><Link href={coinHref(coin.id)} className="table-coin"><CoinIcon coin={coin} size={30}/><span><strong>{coin.name}</strong><small>{coin.symbol}</small></span></Link></td>
                      <td className="mono">{money(coin.price, currency)}</td>
                      <td className="movers-chart-column"><MovementBar change={coin.change24h} max={max}/></td>
                      <td><Change value={coin.change24h}/></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <p className="table-empty">There are no price moves to rank in this snapshot.</p>}
            <div className="movers-board-footer">
              <span role="status">{rows.length} shown · {snapshot.source === "demo" ? "Sample data" : "CoinGecko data"}</span>
              <span><Clock3 size={13} aria-hidden="true"/>{snapshot.source === "demo" ? "Sample window ends" : "Captured at"} {timeFormat.format(new Date(snapshot.capturedAt))} UTC</span>
            </div>
          </section>
          <p className="movers-method">A new snapshot is captured on the first request after 00:00 UTC. The ranking uses the preceding 24 hours.</p>
        </>
      ) : null}
    </>
  );
}
