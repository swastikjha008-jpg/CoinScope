import { rangeDays, type Coin, type CoinDetails, type Currency, type HistoryPoint, type Market, type Range } from "../../types/market";
import { buildDailyMovers } from "../daily-movers";

const end = Date.UTC(2025, 4, 28, 16);
const rates: Record<Currency, number> = { usd: 1, eur: 0.92, inr: 85.4 };

// The identifiers and names refer to real projects. All pricing and market figures are synthetic.
const additionalAssets = [
  ["the-open-network", "Toncoin", "TON", 3.31, 4.76],
  ["shiba-inu", "Shiba Inu", "SHIB", 0.0000142, -6.12],
  ["litecoin", "Litecoin", "LTC", 97.42, 2.47],
  ["hedera-hashgraph", "Hedera", "HBAR", 0.1961, 7.28],
  ["bitcoin-cash", "Bitcoin Cash", "BCH", 408.26, -2.76],
  ["monero", "Monero", "XMR", 387.91, 3.66],
  ["pepe", "Pepe", "PEPE", 0.0000132, 11.64],
  ["arbitrum", "Arbitrum", "ARB", 0.4132, -9.61],
  ["optimism", "Optimism", "OP", 0.7924, -5.11],
  ["aptos", "Aptos", "APT", 5.22, 4.08],
  ["internet-computer", "Internet Computer", "ICP", 5.38, -4.24],
  ["ethereum-classic", "Ethereum Classic", "ETC", 18.32, 1.36],
  ["filecoin", "Filecoin", "FIL", 2.95, -3.64],
  ["render-token", "Render", "RENDER", 4.81, 9.23],
  ["cosmos", "Cosmos Hub", "ATOM", 4.79, -2.34],
  ["maker", "Maker", "MKR", 1807.80, 3.58],
  ["worldcoin-wld", "Worldcoin", "WLD", 1.39, -8.17],
  ["jupiter-exchange-solana", "Jupiter", "JUP", 0.5713, 4.64],
  ["injective-protocol", "Injective", "INJ", 12.28, 8.31],
  ["the-graph", "The Graph", "GRT", 0.1154, -3.58],
  ["immutable-x", "Immutable", "IMX", 0.6283, 5.76],
  ["blockstack", "Stacks", "STX", 0.7317, -4.65],
  ["algorand", "Algorand", "ALGO", 0.2056, 1.28],
  ["bonk", "Bonk", "BONK", 0.0000193, -11.45],
  ["sei-network", "Sei", "SEI", 0.2064, 7.82],
  ["lido-dao", "Lido DAO", "LDO", 0.8622, -3.46],
  ["curve-dao-token", "Curve DAO", "CRV", 0.6425, 6.78],
  ["ethereum-name-service", "Ethereum Name Service", "ENS", 23.17, -4.56],
  ["pancakeswap-token", "PancakeSwap", "CAKE", 2.42, 4.33],
  ["compound-governance-token", "Compound", "COMP", 45.82, -5.69],
  ["loopring", "Loopring", "LRC", 0.1156, 6.53],
  ["1inch", "1inch", "1INCH", 0.2228, -4.18],
] as const;

const assets = [
  ["bitcoin", "Bitcoin", "BTC", 108642.50, 2.34, 8.51, 2150e9, 48.2e9, 19.86e6, 21e6, 112080],
  ["ethereum", "Ethereum", "ETH", 2678.42, 3.82, 5.27, 323.3e9, 21.5e9, 120.7e6, null, 4878],
  ["tether", "Tether", "USDT", 1.0004, 0.02, 0.01, 153e9, 67.1e9, 153e9, null, 1.32],
  ["ripple", "XRP", "XRP", 2.31, -1.24, -3.28, 135.2e9, 2.84e9, 58.6e9, 100e9, 3.4],
  ["binancecoin", "BNB", "BNB", 682.19, 0.67, 4.32, 99.4e9, 1.84e9, 145.7e6, 200e6, 793],
  ["solana", "Solana", "SOL", 174.86, 5.21, 12.08, 91.3e9, 3.62e9, 522e6, null, 293],
  ["usd-coin", "USDC", "USDC", 0.9998, -0.01, 0.02, 61e9, 8.01e9, 61e9, null, 1.17],
  ["dogecoin", "Dogecoin", "DOGE", 0.2276, -2.18, 6.43, 33.9e9, 1.63e9, 149e9, null, 0.73],
  ["cardano", "Cardano", "ADA", 0.7582, 1.78, -1.61, 27.3e9, 632e6, 36e9, 45e9, 3.09],
  ["tron", "TRON", "TRX", 0.2723, -0.81, 2.19, 25.9e9, 475e6, 95e9, null, 0.43],
  ["sui", "Sui", "SUI", 3.72, 8.46, 17.24, 12.1e9, 886e6, 3.25e9, 10e9, 5.35],
  ["avalanche-2", "Avalanche", "AVAX", 24.62, 4.33, 8.62, 10.4e9, 530e6, 422e6, 720e6, 145],
  ["chainlink", "Chainlink", "LINK", 16.48, 2.14, 9.34, 10.3e9, 471e6, 626e6, 1e9, 53],
  ["stellar", "Stellar", "XLM", 0.2891, -3.12, -4.32, 8.96e9, 228e6, 31e9, 50e9, 0.88],
  ["polkadot", "Polkadot", "DOT", 4.55, -1.33, 2.26, 6.93e9, 177e6, 1.52e9, null, 55],
  ["uniswap", "Uniswap", "UNI", 7.08, 3.26, 7.92, 4.25e9, 251e6, 600e6, 1e9, 44.92],
  ["near", "NEAR Protocol", "NEAR", 2.94, -1.71, 3.14, 3.58e9, 149e6, 1.22e9, null, 20.44],
  ["aave", "Aave", "AAVE", 262.75, 6.11, 10.42, 3.99e9, 483e6, 15.2e6, 16e6, 661.69],
  ...additionalAssets.map(([id, name, symbol, price, change], index) => {
    const cap = Math.round(3.45e9 * (0.92 ** index));
    return [id, name, symbol, price, change, change * 1.4, cap, cap * 0.042, Math.round(cap / price), null, null] as const;
  }),
] as const;

const descriptions: Record<string, [string, string]> = {
  bitcoin: ["Bitcoin is an open, peer-to-peer monetary network. Transactions are recorded on a public blockchain and validated by miners through proof of work.", "https://bitcoin.org/"],
  ethereum: ["Ethereum is a public blockchain for smart contracts and decentralized applications. Ether pays for computation and helps secure the network through proof of stake.", "https://ethereum.org/"],
  solana: ["Solana is a proof-of-stake blockchain designed for fast transactions. SOL is used for fees and staking.", "https://solana.com/"],
  tether: ["Tether’s USD₮ is a stablecoin designed to track the US dollar and is issued on several blockchain networks.", "https://tether.to/"],
  ripple: ["XRP is the native asset of the XRP Ledger, a public network built to transfer and exchange assets.", "https://xrpl.org/"],
  binancecoin: ["BNB is used for transaction fees and staking on BNB Chain.", "https://www.bnbchain.org/"],
  "usd-coin": ["USDC is a dollar-denominated stablecoin issued by Circle and supported on several blockchain networks.", "https://www.circle.com/usdc"],
  dogecoin: ["Dogecoin is a peer-to-peer cryptocurrency that uses proof of work and launched in 2013.", "https://dogecoin.com/"],
  cardano: ["Cardano is a proof-of-stake blockchain. ADA is its native currency and is used for fees, staking and governance.", "https://cardano.org/"],
  tron: ["TRON is a delegated proof-of-stake network. TRX is its native asset.", "https://trondao.org/"],
  "avalanche-2": ["Avalanche is a platform for decentralized applications and purpose-built blockchains. AVAX is its native asset.", "https://www.avax.network/"],
  chainlink: ["Chainlink supplies decentralized oracle services that connect smart contracts to external data and networks.", "https://chain.link/"],
  sui: ["Sui is a proof-of-stake blockchain that uses the Move language and an object-based data model.", "https://sui.io/"],
  stellar: ["Stellar is a public network for issuing and transferring digital assets. Lumens pay for network fees.", "https://stellar.org/"],
  polkadot: ["Polkadot connects specialized blockchains through a shared security and interoperability model.", "https://polkadot.com/"],
  uniswap: ["Uniswap is a decentralized exchange protocol based on automated liquidity pools. UNI is its governance token.", "https://uniswap.org/"],
  near: ["NEAR is a proof-of-stake platform for decentralized applications that uses sharding to distribute workload.", "https://near.org/"],
  aave: ["Aave is an open liquidity protocol for borrowing and supplying digital assets through smart contracts.", "https://aave.com/"],
};

const day = 86_400_000;
const profile = [0, -0.10, 0.11, 0.01, 0.28, 0.24, 0.49, 0.29, 0.35, 0.67, 0.61, 0.83, 0.72, 0.90, 0.74, 1.08, 1];

export function demoHistory(id: string, currency: Currency, range: Range): HistoryPoint[] {
  const index = assets.findIndex((asset) => asset[0] === id);
  if (index < 0) return [];
  const [, , , price, change24h, change7d, , volume] = assets[index];
  const days = rangeDays[range];
  const count = days === 1 ? 97 : 145;
  const span = days === 1 ? change24h / 100 : days === 7 ? change7d / 100 : change7d / 100 * Math.log2(days / 3);
  const close = price * rates[currency];
  const start = close / (1 + span);
  return Array.from({ length: count }, (_, point) => {
    const progress = point / (count - 1);
    const frame = progress * (profile.length - 1);
    const from = Math.floor(frame);
    const path = profile[from] + ((profile[from + 1] ?? profile[from]) - profile[from]) * (frame - from);
    const detail = Math.sin(point * 1.79 + index) * 0.055 * Math.sin(progress * Math.PI);
    return {
      time: Math.round(end - (1 - progress) * days * day),
      price: point === count - 1 ? close : Math.max(close * 0.1, start + (close - start) * (path + detail)),
      volume: volume * rates[currency] * (0.67 + 0.34 * Math.abs(Math.sin(point * 0.46 + index)) + progress * 0.1),
    };
  });
}

export function demoMarket(currency: Currency): Market {
  const rate = rates[currency];
  const coins: Coin[] = assets.map(([id, name, symbol, price, change24h, change7d, cap, volume, circulating, max, ath], index) => ({
    id, name, symbol, image: null, rank: index + 1, price: price * rate, change24h, change7d,
    marketCap: cap * rate, volume: volume * rate, circulating, max, ath: ath === null ? null : ath * rate,
    low: price * rate * (1 - Math.max(0.001, Math.abs(change24h) / 80)),
    high: price * rate * (1 + Math.max(0.001, Math.abs(change24h) / 125)),
    sparkline: demoHistory(id, currency, "7D").filter((_, index) => index % 4 === 0).map((point) => point.price),
    updatedAt: null,
  }));
  return { coins, global: { marketCap: 3.62e12 * rate, volume: 129.8e9 * rate, change24h: 2.46, btc: 59.39, eth: 8.93, active: 16842 }, updatedAt: null, source: "demo" };
}

export function demoDetails(id: string, currency: Currency): CoinDetails | null {
  const coin = demoMarket(currency).coins.find((item) => item.id === id);
  if (!coin) return null;
  const [description, website] = descriptions[id] ?? ["", null];
  return { ...coin, description, website };
}

export function demoDailyMovers(currency: Currency, day: string) {
  const capturedAt = day + "T00:00:00.000Z";
  const session = Date.parse(capturedAt) / 86_400_000;
  const quotes = assets.map(([id, name, symbol, price, change], index) => ({
    id, name, symbol, image: null, rank: index + 1, price: price * rates[currency],
    change24h: change * (1 + Math.sin(session * 1.17 + index * 1.61) * 0.32),
  }));
  return buildDailyMovers(quotes, day, capturedAt, "demo");
}
