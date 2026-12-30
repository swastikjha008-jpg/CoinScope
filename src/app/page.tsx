import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, Globe2, Star } from "lucide-react";
import { Brand, BrandMark } from "@/components/brand/brand";
import { MarketPreview } from "@/components/landing/market-preview";
import { Snapshot } from "@/components/landing/snapshot";
import { DailyBrief, DataGuide } from "@/components/landing/daily-brief";
import { ResearchBrief } from "@/components/landing/research-brief";
import { Change, CoinIcon } from "@/components/market/coin-ui";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { demoHistory, demoMarket } from "@/lib/api/demo";
import { isDemo } from "@/lib/api/coingecko";
import { coinHref, money, percent } from "@/lib/utils/format";

const sample = demoMarket("usd");
const featured = ["bitcoin", "ethereum", "solana"].flatMap((id) => sample.coins.filter((coin) => coin.id === id));
const sampleMovers = ["sui", "solana", "stellar"].flatMap((id) => sample.coins.filter((coin) => coin.id === id));
const history = Object.fromEntries(featured.map((coin) => [coin.id, demoHistory(coin.id, "usd", "7D")]));

const features = [
  { title: "See what moved.", copy: "Compare market leaders, track 24-hour movers and see how the market is distributed.", icon: Globe2, href: "/markets" },
  { title: "Follow the price.", copy: "Scrub across a price chart and zoom from the last 24 hours out to a year of history.", icon: ChartNoAxesCombined, href: "/coins/bitcoin" },
  { title: "Keep your shortlist.", copy: "Save the coins you follow to a watchlist that stays in your browser.", icon: Star, href: "/watchlist" },
];

export default function Home() {
  return (
    <>
      <header className="landing-header">
        <div className="wrap landing-nav">
          <Brand/>
          <nav aria-label="Main navigation">
            <Link href="/" aria-current="page">Overview</Link><Link href="/markets">Markets</Link><Link href="/movers">Daily Movers</Link><Link href="/watchlist">Watchlist</Link><Link href="/research">AI Research</Link>
          </nav>
          <div className="nav-actions"><ThemeToggle/><Link href="/markets" className="button primary compact">Explore Markets <ArrowUpRight size={16}/></Link></div>
        </div>
      </header>
      <main id="main">
        <section className="landing-hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">The crypto<br className="desktop-break"/> market,<br className="desktop-break"/> <em>in focus.</em></h1>
            <p>Track cryptocurrency prices, explore market trends and keep the coins you care about within reach.</p>
            <div className="hero-actions">
              <Link href="/markets" className="button primary">Explore Markets <ArrowUpRight size={19}/></Link>
              <Link href="/watchlist" className="button secondary"><Star size={17}/> View Watchlist</Link>
            </div>
          </div>
          <MarketPreview coins={featured} history={history}/>
        </section>
        <Snapshot initial={isDemo() ? sample : undefined}/>
        <section className="features wrap" aria-labelledby="features-title">
          <div className="features-head"><h2 id="features-title">Explore the market.</h2><p>Start with the big picture, then look closer at the coins that interest you.</p></div>
          <div className="feature-grid">
            {features.map(({ title, copy, icon: Icon, href }) => (
              <Link className="feature" key={title} href={href}>
                <span className="feature-icon"><Icon size={24}/></span>
                <h3>{title}</h3><p>{copy}</p><ArrowUpRight size={20} className="feature-arrow"/>
              </Link>
            ))}
          </div>
          <section className="workspace-preview" aria-labelledby="workspace-preview-title">
            <div className="workspace-preview-copy">
              <h2 id="workspace-preview-title">From the big picture to a single coin.</h2>
              <p>Compare market share and daily price changes side by side, then open any coin for a closer look.</p>
              <Link className="button secondary" href="/markets">Tour the dashboard <ArrowUpRight size={16}/></Link>
            </div>
            <div className="workspace-preview-frame">
              <div className="workspace-preview-top"><strong>Market overview</strong><span className="data-tag">Sample data</span></div>
              <div className="workspace-preview-distribution">
                <div><span>Market cap</span><strong className="mono">{money(sample.global?.marketCap, "usd", true)}</strong></div>
                <div><span>Bitcoin dominance</span><strong className="mono">{percent(sample.global?.btc)}</strong></div>
                <div className="preview-share" aria-hidden="true"><i/><i/><i/></div>
              </div>
              {featured.map((coin) => <Link className="workspace-preview-row" href={coinHref(coin.id)} key={coin.id}>
                <CoinIcon coin={coin} size={25}/><strong>{coin.name}</strong><span className="mono">{money(coin.price)}</span><Change value={coin.change24h}/><ArrowUpRight size={14}/>
              </Link>)}
            </div>
          </section>
          <DailyBrief coins={sampleMovers}/>
          <DataGuide/>
          <ResearchBrief/>
          <div className="landing-cta">
            <div><h2>See the market clearly.</h2><Link className="button cta-button" href="/markets">Open the dashboard <ArrowRight size={18}/></Link></div>
            <div className="cta-mark" aria-hidden="true"><BrandMark size={300}/></div>
          </div>
        </section>
      </main>
      <footer className="landing-footer">
        <div className="wrap footer-inner">
          <Brand/>
          <nav aria-label="Footer navigation"><Link href="/markets">Markets</Link><Link href="/movers">Daily Movers</Link><Link href="/watchlist">Watchlist</Link><Link href="/research">AI Research</Link><a href="https://www.coingecko.com/" target="_blank" rel="noreferrer">Data by CoinGecko <ArrowUpRight size={13}/></a></nav>
          <small>For informational use only.</small>
        </div>
      </footer>
    </>
  );
}
