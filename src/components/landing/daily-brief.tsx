import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Change, CoinIcon } from "@/components/market/coin-ui";
import { MovementBar } from "@/components/market/movement-bar";
import type { Coin } from "@/types/market";

const questions = [
  { question: "How are daily movers ranked?", answer: "The biggest percentage swings come first, whether prices went up or down. Choose 10, 20 or 50 coins, or open a coin to see its longer-term price history." },
  { question: "When does the ranking refresh?", answer: "The first request after midnight UTC captures a new snapshot of the preceding 24 hours. The capture time is shown on Daily Movers." },
  { question: "What does “Sample data” mean?", answer: "The landing-page previews use example figures. The market pages identify CoinGecko data and label sample figures when demo mode is active." },
  { question: "Where is my watchlist saved?", answer: "Your watchlist is stored in the browser where you saved it. It’s available the next time you open CoinScope in that browser." },
];

export function DailyBrief({ coins }: { coins: Coin[] }) {
  const max = Math.max(...coins.map((coin) => Math.abs(coin.change24h ?? 0)));

  return (
    <section className="landing-movers" aria-labelledby="landing-movers-title">
      <div className="landing-movers-content">
        <h2 id="landing-movers-title">See which coins moved most.</h2>
        <p>Spot the day’s biggest swings in one list. Scan the top 10, widen your view to 50, or jump from a price move to the coin’s full history.</p>
        <Link href="/movers" className="button primary">Explore Daily Movers <ArrowUpRight size={16}/></Link>
      </div>
      <div className="landing-movers-preview">
        <div className="landing-movers-preview-head"><strong>24-hour moves</strong><span className="data-tag">Sample data</span></div>
        <ol>
          {coins.map((coin, index) => (
            <li key={coin.id}>
              <span className="mono muted">{String(index + 1).padStart(2, "0")}</span>
              <CoinIcon coin={coin} size={31}/><span className="brief-coin"><strong>{coin.name}</strong><small>{coin.symbol}</small></span>
              <MovementBar change={coin.change24h ?? 0} max={max}/>
              <Change value={coin.change24h}/>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function DataGuide() {
  return (
    <section className="landing-guide" aria-labelledby="landing-guide-title">
      <div><h2 id="landing-guide-title">Get to know your data.</h2><p>How to read the rankings and keep track of the coins you follow.</p></div>
      <div className="landing-guide-questions">
        {questions.map(({ question, answer }) => (
          <details key={question}><summary>{question}<ChevronDown size={18} aria-hidden="true"/></summary><p>{answer}</p></details>
        ))}
      </div>
    </section>
  );
}
