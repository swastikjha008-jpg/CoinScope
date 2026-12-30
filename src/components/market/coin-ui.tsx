"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Star } from "lucide-react";
import { toggleWatch, useWatchlist } from "@/hooks/use-market";
import { changeTone, percent } from "@/lib/utils/format";
import type { CoinResult } from "@/types/market";

const localIcons: Record<string, string> = {
  bitcoin: "btc.svg", ethereum: "eth.svg", tether: "usdt.svg", ripple: "xrp.svg",
  binancecoin: "bnb.svg", solana: "sol.svg", "usd-coin": "usdc.svg", dogecoin: "doge.svg",
  cardano: "ada.svg", tron: "trx.svg", "avalanche-2": "avax.svg", chainlink: "link.svg",
  stellar: "xlm.svg", polkadot: "dot.svg", uniswap: "uni.svg", aave: "aave.svg",
  sui: "sui.jpg", near: "near.jpg",
};

export function CoinIcon({ coin, size = 34 }: { coin: CoinResult; size?: number }) {
  const [failed, setFailed] = useState<string>();
  const file = Object.hasOwn(localIcons, coin.id) ? localIcons[coin.id] : null;
  const source = file ? "/coins/" + file : coin.image;
  return (
    <span className="coin-icon" aria-hidden="true" style={{ width: size, height: size }}>
      {source && failed !== source ? <Image src={source} alt="" width={size} height={size} unoptimized onError={() => setFailed(source)}/>
        : <span>{coin.symbol.slice(0, 2)}</span>}
    </span>
  );
}

export function Change({ value, badge = false, period }: { value: number | null | undefined; badge?: boolean; period?: string }) {
  const tone = changeTone(value);
  const Icon = tone === "up" ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={"change " + tone + (badge ? " change-badge" : "")}>
      {badge && tone !== "neutral" ? <Icon size={13} aria-hidden="true"/> : null}
      {percent(value, true)}
      {period ? <span className="change-period">{period}</span> : null}
    </span>
  );
}

export function WatchButton({ coin, expanded = false }: { coin: CoinResult; expanded?: boolean }) {
  const saved = useWatchlist().includes(coin.id);
  const action = saved ? "Remove " + coin.name + " from watchlist" : "Add " + coin.name + " to watchlist";
  const label = expanded ? (saved ? "Watching " : "Add to watchlist, ") + coin.name : action;
  return (
    <button type="button" className={(expanded ? "button secondary" : "icon-button") + " watch-button" + (saved ? " saved" : "")}
      onClick={() => toggleWatch(coin.id)} aria-label={label} title={action} aria-pressed={saved}>
      <Star size={expanded ? 17 : 16} fill={saved ? "currentColor" : "none"}/>
      {expanded ? saved ? "Watching" : "Add to watchlist" : null}
    </button>
  );
}
