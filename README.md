# CoinScope

See the market clearly. A Next.js cryptocurrency dashboard with historical price charts, market rankings, trending coins and a browser-local watchlist.

## Screenshots

| Markets dashboard | Daily Movers |
| --- | --- |
| [![Markets dashboard with a Bitcoin price chart and market statistics](docs/screenshots/markets-desktop.png)](docs/screenshots/markets-desktop.png) | [![Daily Movers ranking the largest 24-hour gains and losses](docs/screenshots/daily-movers-desktop.png)](docs/screenshots/daily-movers-desktop.png) |

- **Landing page** · [Desktop](docs/screenshots/landing-desktop.png) · [Mobile](docs/screenshots/landing-mobile.png)
- **Market views on mobile** · [Markets dashboard](docs/screenshots/markets-mobile.png) · [Daily Movers](docs/screenshots/daily-movers-mobile.png)
- **Coin details and watchlist** · [Bitcoin details](docs/screenshots/bitcoin-details.png) · [Watchlist](docs/screenshots/watchlist.png)
- **AI Research** · [Example answer](docs/screenshots/ai-research-example.png) · [Mobile](docs/screenshots/ai-research-mobile.png)

## Run locally

Requires Node.js 20.9 or later and pnpm.

```sh
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000). CoinScope starts with labeled synthetic demo data when no API key is configured. To use CoinGecko, copy `.env.example` to `.env.local`, set `COINGECKO_API_KEY` to a Demo API key and restart the server. `COINSCOPE_DEMO=1` forces demo mode. The key is read only by the server.

The landing chart is an interactive demo preview. Configured markets and coin pages use batched, cached [CoinGecko Demo API](https://docs.coingecko.com/demo/reference/coins-markets) requests. CoinScope polls periodically and shows the time reported by CoinGecko. Watchlist and currency preferences are stored in this browser.

[Daily Movers](http://localhost:3000/movers) ranks gains and losses together by absolute 24-hour percentage change. Each currency gets a new snapshot on its first request after midnight UTC, using up to 100 coins by market capitalization. Choose the top 10, 20, or 50 from that snapshot. Demo mode uses 50 synthetic quotes and updates its sample rankings at the same daily boundary.

## AI Research

Add `OPENROUTER_API_KEY` to `.env.local`, restart the server, and open [AI Research](http://localhost:3000/research). The key stays on the server. The default model is `openai/gpt-4.1-mini`. Override it with `OPENROUTER_MODEL` to use a different OpenRouter chat model.

Ask about a stock, earnings release, or crypto asset and follow up in the same chat. Web search is on by default. Answers show source links when OpenRouter returns them. Web search can add [OpenRouter usage costs](https://openrouter.ai/docs/guides/features/server-tools/web-search).

## Verify

```sh
pnpm test
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

## Credits

[Family](https://21st.dev/community/sites/family.co) informed the landing page’s product-first composition and section pacing. [Web3Bento](https://21st.dev/@romanvasnev/components/web3-bento) informed the asymmetric workspace, chart range controls and market insight tiles. CoinScope implements these patterns with its own components and market-data types.

Coin icons are from [Cryptocurrency Icons](https://github.com/spothq/cryptocurrency-icons/blob/master/LICENSE.md) and [CoinGecko](https://www.coingecko.com/). The CoinScope brand assets live in `public/brand`.

Market data is for informational use only.
