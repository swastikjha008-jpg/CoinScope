"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { Activity, ArrowUpRight, ChartNoAxesCombined, ChevronRight, CircleDot, LayoutGrid, RefreshCw, Sparkles, Star } from "lucide-react";
import { Brand } from "@/components/brand/brand";
import { CurrencyControl } from "@/components/ui/preferences";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SearchDialog } from "@/components/ui/search-dialog";
import { useMarket, useWatchlist } from "@/hooks/use-market";

const navigation = [
  { href: "/", title: "Overview", icon: LayoutGrid },
  { href: "/markets", title: "Markets", icon: ChartNoAxesCombined },
  { href: "/movers", title: "Daily Movers", icon: Activity },
  { href: "/watchlist", title: "Watchlist", icon: Star },
  { href: "/research", title: "AI Research", icon: Sparkles },
];
const utcTime = new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit", timeZone: "UTC", hourCycle: "h23" });

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const client = useQueryClient();
  const market = useMarket();
  const watchlist = useWatchlist();
  const research = path === "/research";
  const title = path.startsWith("/coins/") ? "Coin details" : navigation.find(({ href }) => href === path)?.title ?? "Markets";
  const demo = market.data?.source === "demo";
  const stamp = market.data?.updatedAt;
  const stale = Boolean(market.data && (market.isError || (stamp && market.dataUpdatedAt - Date.parse(stamp) > 20 * 60_000)));
  const lastRefresh = market.dataUpdatedAt ? utcTime.format(market.dataUpdatedAt) + " UTC" : null;
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <Brand/>
        <nav aria-label="Workspace navigation">
          {navigation.map(({ href, title, icon: Icon }) => {
            const active = path === href || (href === "/markets" && path.startsWith("/coins/"));
            return (
              <Link href={href} key={href} aria-current={active ? "page" : undefined} title={title}>
                <Icon size={18}/><span>{title}</span>
                {href === "/watchlist" && watchlist.length ? <small>{watchlist.length}</small> : null}
              </Link>
            );
          })}
        </nav>
        <div className="sidebar-footer">
          <a href="https://www.coingecko.com/" target="_blank" rel="noreferrer">CoinGecko data <ArrowUpRight size={13}/></a>
          <span>For informational use only.</span>
        </div>
      </aside>
      <div className="app-workspace">
        <header className="app-topbar">
          <div className="breadcrumb"><span>CoinScope</span><ChevronRight size={13}/><strong>{title}</strong></div>
          <div className="top-controls"><SearchDialog/>{!research ? <CurrencyControl/> : null}<ThemeToggle/>
            {!research ? <button className="icon-button refresh-button" aria-label="Refresh market data" title="Refresh market data" disabled={market.isFetching} onClick={() => {
              void client.invalidateQueries({ predicate: ({ queryKey }) => ["market", "daily-movers", "watched", "coin", "history", "trending"].includes(String(queryKey[0])) });
            }}>
              <RefreshCw size={16} className={market.isFetching ? "rotating" : undefined}/>
            </button> : null}
          </div>
          {!research ? <span className="feed-state" role="status" title={demo || !lastRefresh ? undefined : "Last successful refresh " + lastRefresh}>
            <CircleDot size={13}/>{demo ? "Demo data" : stale ? "Stale data" : stamp ? "Updated " + utcTime.format(Date.parse(stamp)) + " UTC" : market.isError ? "Data unavailable" : "Fetching data"}
          </span> : null}
        </header>
        <main id="main" className="app-content">{children}</main>
      </div>
    </div>
  );
}
