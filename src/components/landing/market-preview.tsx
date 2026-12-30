"use client";

import { useState } from "react";
import { ChartNoAxesCombined, CircleDot } from "lucide-react";
import { LazyMotion, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import { PricePlot, Sparkline } from "@/components/charts/price-plot";
import { Change, CoinIcon } from "@/components/market/coin-ui";
import { money } from "@/lib/utils/format";
import type { Coin, HistoryPoint } from "@/types/market";

export function MarketPreview({ coins, history }: { coins: Coin[]; history: Record<string, HistoryPoint[]> }) {
  const [active, setActive] = useState(coins[0].id);
  const [animate, setAnimate] = useState(false);
  const coin = coins.find((item) => item.id === active) ?? coins[0];
  return (
    <div className="hero-visual">
      <div className="scope-field" aria-hidden="true"><i/><i/><i/><i/><i/><i/><b/><b/></div>
      <div className="instrument">
        <div className="instrument-top">
          <span><ChartNoAxesCombined size={15}/> Price monitor</span>
          <span className="data-tag"><CircleDot size={12}/> Sample data</span>
        </div>
        <div className="instrument-main">
          <div className="instrument-value">
            <div className="instrument-coin"><CoinIcon coin={coin} size={25}/><strong>{coin.name}</strong><span>{coin.symbol} / USD</span></div>
            <div className="instrument-price"><strong>{money(coin.price)}</strong><Change value={coin.change7d} badge/></div>
          </div>
          <span className="range-caption">7D</span>
        </div>
        <LazyMotion features={domAnimation} strict>
          <m.div key={active} initial={animate ? { opacity: 0.65 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.22 }}>
            <PricePlot points={history[active]} currency="usd" range="7D" label={coin.name + " demo price chart"} preview/>
          </m.div>
        </LazyMotion>
        <div className="instrument-coins" aria-label="Preview cryptocurrency">
          {coins.map((item) => (
            <button type="button" key={item.id} aria-pressed={active === item.id} onClick={() => {
              setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
              setActive(item.id);
            }}>
              <CoinIcon coin={item} size={22}/>
              <span><strong>{item.symbol}</strong><Change value={item.change7d}/></span>
              <Sparkline points={item.sparkline} negative={(item.change7d ?? 0) < 0} width={38} height={18}/>
              <span className="sr-only">Preview {item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
