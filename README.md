<div align="center">

<img src="public/brand/mark-dark.svg" width="90" alt="CoinScope Logo" />

# CoinScope.

### The crypto market, in focus.

A modern cryptocurrency intelligence dashboard for tracking prices, exploring market trends, discovering daily movers, and researching financial assets with AI.

[![Live Demo](https://img.shields.io/badge/EXPLORE%20COINSCOPE-C2F970?style=for-the-badge&logo=vercel&logoColor=black)](https://coin-scope-taupe.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js%2016-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

![CoinGecko](https://img.shields.io/badge/CoinGecko-8DC63F?style=flat-square)
![OpenRouter](https://img.shields.io/badge/OpenRouter-615CED?style=flat-square)
![TanStack Query](https://img.shields.io/badge/TanStack%20Query-FF4154?style=flat-square&logo=reactquery&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-8884D8?style=flat-square)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white)

[Overview](#overview) ·
[Features](#features) ·
[Screenshots](#screenshots) ·
[Tech Stack](#tech-stack) ·
[Getting Started](#getting-started)

</div>

---

## Overview

**CoinScope** brings cryptocurrency market intelligence into a single, beautifully designed workspace.

From tracking Bitcoin's latest available price to discovering the day's biggest market movements, CoinScope simplifies financial data through interactive visualizations, insightful statistics, and a distraction-free interface.

Powered by **CoinGecko** for market data and **OpenRouter** for AI-assisted research.

No wallets. No trading. No unnecessary complexity.

Just the market, in focus.

<div align="center">

<a href="https://coin-scope-taupe.vercel.app/markets">
  <img src="docs/screenshots/markets-desktop.png" width="100%" alt="CoinScope Market Dashboard" />
</a>

<sub>The CoinScope market intelligence workspace — demo data shown.</sub>

</div>

---

## Features

| Feature | Description |
| :--- | :--- |
| 📊 **Market Overview** | Monitor market capitalization, trading volume, Bitcoin dominance, and market distribution. |
| 📈 **Interactive Charts** | Explore historical prices across 24H, 7D, 30D, 90D, and 1Y timeframes. |
| ⚡ **Daily Movers** | Discover the biggest cryptocurrency gainers and losers through daily rankings. |
| 🪙 **Coin Intelligence** | Explore individual cryptocurrencies, supply information, historical prices, and trading volumes. |
| ✨ **AI Research** | Research stocks, earnings reports, companies, and cryptocurrencies using AI. |
| ⭐ **Watchlist** | Save your favorite cryptocurrencies locally without creating an account. |
| 🔍 **Instant Search** | Find cryptocurrencies by name or symbol. |
| 💱 **Multiple Currencies** | Switch between USD, EUR, and INR. |
| 🌗 **Adaptive Themes** | Beautiful dark, light, and system themes. |
| 📱 **Responsive Design** | A seamless experience across desktops, tablets, and mobile devices. |

---

## Screenshots

### Market Overview

An interactive bento-style dashboard bringing the essential cryptocurrency market metrics into one view.

![Market Overview](docs/screenshots/markets-desktop.png)

### Explore the Market

<table>
  <tr>
    <td align="center" width="50%">
      <strong>Daily Movers</strong>
      <br/><br/>
      <img src="docs/screenshots/daily-movers-desktop.png" width="100%" alt="Daily Movers" />
      <br/>
      <sub>Discover the biggest daily market movements.</sub>
    </td>
    <td align="center" width="50%">
      <strong>Coin Details</strong>
      <br/><br/>
      <img src="docs/screenshots/bitcoin-details.png" width="100%" alt="Bitcoin Details" />
      <br/>
      <sub>Explore individual cryptocurrency statistics.</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>AI Research</strong>
      <br/><br/>
      <img src="docs/screenshots/ai-research-example.png" width="100%" alt="AI Research" />
      <br/>
      <sub>AI-powered financial research with optional web search.</sub>
    </td>
    <td align="center" width="50%">
      <strong>Personal Watchlist</strong>
      <br/><br/>
      <img src="docs/screenshots/watchlist.png" width="100%" alt="Watchlist" />
      <br/>
      <sub>Keep your favorite cryptocurrencies in one place.</sub>
    </td>
  </tr>
</table>

### Mobile Experience

<div align="center">

<img src="docs/screenshots/markets-mobile.png" width="30%" alt="Mobile Markets" />
<img src="docs/screenshots/daily-movers-mobile.png" width="30%" alt="Mobile Daily Movers" />
<img src="docs/screenshots/ai-research-mobile.png" width="30%" alt="Mobile AI Research" />

</div>

<details>
<summary><strong>View Landing Page</strong></summary>

<br/>

<div align="center">

<img src="docs/screenshots/landing-desktop.png" width="100%" alt="Desktop Landing Page" />

<br/><br/>

<img src="docs/screenshots/landing-mobile.png" width="35%" alt="Mobile Landing Page" />

</div>

</details>

> Screenshots display sample market data and example AI output for demonstration purposes.

---

## AI Research

CoinScope goes beyond price charts.

The integrated AI research workspace allows users to explore financial assets through natural-language conversations powered by OpenRouter.

- Research cryptocurrencies and public companies.
- Understand earnings reports and financial metrics.
- Explore potential risks and market developments.
- Ask follow-up questions within the same conversation.
- Enable optional web search.
- Access source links when returned by the provider.

<div align="center">

[![Open AI Research](https://img.shields.io/badge/Explore%20AI%20Research-C2F970?style=for-the-badge)](https://coin-scope-taupe.vercel.app/research)

</div>

---

## Daily Movers

A dedicated workspace for discovering the most significant cryptocurrency price movements over the previous 24 hours.

- Top 10, 20, and 50 market movers.
- Biggest gainers and losers.
- Visual percentage change indicators.
- Daily ranking snapshots refreshed on the first request after midnight UTC.
- Rankings based on the absolute size of price movements within the tracked market universe.

---

## Tech Stack

<div align="center">

| Category | Technologies |
| :--- | :--- |
| Framework | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white) |
| Frontend | ![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) |
| Styling | ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) ![Radix UI](https://img.shields.io/badge/Radix%20UI-161618?style=flat-square) |
| Visualization | ![Recharts](https://img.shields.io/badge/Recharts-8884D8?style=flat-square) |
| Animations | ![Motion](https://img.shields.io/badge/Motion-FFF312?style=flat-square&logoColor=black) |
| Data Fetching | ![TanStack Query](https://img.shields.io/badge/TanStack%20Query-FF4154?style=flat-square) |
| Market API | ![CoinGecko](https://img.shields.io/badge/CoinGecko-8DC63F?style=flat-square) |
| AI Integration | ![OpenRouter](https://img.shields.io/badge/OpenRouter-615CED?style=flat-square) |
| Icons | ![Lucide](https://img.shields.io/badge/Lucide-F56565?style=flat-square&logo=lucide&logoColor=white) |
| Package Manager | ![pnpm](https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white) |
| Deployment | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) |

</div>

---

## Getting Started

### Prerequisites

- Node.js 24 recommended
- pnpm
- CoinGecko API key — optional for market data
- OpenRouter API key — required for AI Research

### 1. Clone the repository

```bash
git clone https://github.com/swastikjha008-jpg/CoinScope.git

cd CoinScope
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

Create a `.env.local` file in the root directory using `.env.example` as a reference.

```env
# CoinGecko Market Data
COINGECKO_API_KEY=

# Enable Market Demo Mode
COINSCOPE_DEMO=0

# OpenRouter AI Research
OPENROUTER_API_KEY=

# AI Model
OPENROUTER_MODEL=openai/gpt-4.1-mini
```

| Environment Variable | Purpose |
| :--- | :--- |
| `COINGECKO_API_KEY` | Enables CoinGecko market data |
| `COINSCOPE_DEMO` | Forces demo mode when set to `1` |
| `OPENROUTER_API_KEY` | Enables AI Research |
| `OPENROUTER_MODEL` | Configures the AI model |

> [!TIP]
> CoinScope supports clearly labeled market demo data, allowing you to explore the dashboard without configuring API keys.

### 4. Start the development server

```bash
pnpm dev
```

Open **http://localhost:3000** in your browser.

---

## API Integration

CoinScope uses Next.js server-side route handlers to communicate with external APIs while keeping credentials out of the browser.

| API | Purpose |
| :--- | :--- |
| CoinGecko | Cryptocurrency market data and rankings |
| CoinGecko Market Chart | Historical price and volume data |
| CoinGecko Trending | Trending cryptocurrencies |
| OpenRouter | AI-powered financial research |

### Data Handling

- Server-side API integration.
- Batched market data requests.
- TanStack Query caching.
- Periodic market data refreshes.
- Rate-limit and error handling.
- Clearly labeled synthetic demo data.
- Browser-local watchlist persistence.

Market quotes are periodically refreshed rather than streamed tick by tick.

AI Research and web search may incur OpenRouter usage charges. Public deployments should implement appropriate access controls and rate limits before enabling paid research requests.

---

## Project Structure

```text
CoinScope/
├── docs/
│   └── screenshots/
├── public/
│   ├── brand/
│   └── coins/
├── src/
│   ├── app/
│   │   ├── (workspace)/
│   │   │   ├── markets/
│   │   │   ├── movers/
│   │   │   ├── coins/
│   │   │   ├── watchlist/
│   │   │   └── research/
│   │   └── api/
│   ├── components/
│   │   ├── brand/
│   │   ├── charts/
│   │   ├── dashboard/
│   │   ├── landing/
│   │   ├── market/
│   │   ├── research/
│   │   └── ui/
│   ├── hooks/
│   ├── lib/
│   ├── providers/
│   └── types/
├── tests/
├── .env.example
├── package.json
└── README.md
```

---

## Development

```bash
# Development server
pnpm dev

# Run tests
pnpm test

# Lint
pnpm lint

# Type checking
pnpm exec tsc --noEmit

# Production build
pnpm build

# Start production server
pnpm start
```

---

## Acknowledgements

- [CoinGecko](https://www.coingecko.com/) — cryptocurrency market data.
- [OpenRouter](https://openrouter.ai/) — AI research infrastructure.
- [21st.dev](https://21st.dev/) — component and design inspiration.
- [Family](https://21st.dev/community/sites/family.co) — landing page design inspiration.
- [Web3Bento](https://21st.dev/@romanvasnev/components/web3-bento) — dashboard design inspiration.
- [Cryptocurrency Icons](https://github.com/spothq/cryptocurrency-icons) — cryptocurrency assets.

---

## Disclaimer

CoinScope is designed for market monitoring, educational purposes, and financial research. Market data and AI-generated responses should not be considered financial advice.

---

<div align="center">

<img src="public/brand/mark-dark.svg" width="50" alt="CoinScope Logo" />

### See the market clearly.

Designed & developed by **[Swastik Jha](https://github.com/swastikjha008-jpg)**

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/swastikjha008-jpg)

If you find this project interesting, consider giving it a ⭐

**Always Building. Always Learning.**

</div>
