import { NextRequest, NextResponse } from "next/server";
import { coinDetails, coinHistory, coinSearch, dailyMovers, isDemo, market, MarketError, trending } from "@/lib/api/coingecko";
import { demoDailyMovers, demoDetails, demoHistory, demoMarket } from "@/lib/api/demo";
import { validId } from "@/lib/api/normalize";
import { utcDay } from "@/lib/daily-movers";
import { currencies, ranges, type Currency, type Range } from "@/types/market";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const currency = (params.get("currency") || "usd") as Currency;
  const range = (params.get("range") || "7D") as Range;
  const view = params.get("view") || "market";
  const id = params.get("id");
  const ids = params.get("ids")?.split(",") ?? [];
  if (!currencies.includes(currency) || !ranges.includes(range)
    || (["coin", "history"].includes(view) && !validId(id))
    || ids.length > 250 || ids.some((item) => !validId(item))) {
    return NextResponse.json({ error: "Invalid market request." }, { status: 400 });
  }

  const demo = isDemo();
  const source = demo ? "demo" : "coingecko";
  try {
    switch (view) {
      case "daily-movers": {
        const day = utcDay(new Date());
        return NextResponse.json(demo ? demoDailyMovers(currency, day) : await dailyMovers(currency, day));
      }
      case "market": {
        if (!demo) return NextResponse.json(await market(currency, ids));
        const snapshot = demoMarket(currency);
        if (ids.length) snapshot.coins = snapshot.coins.filter((item) => ids.includes(item.id));
        return NextResponse.json(snapshot);
      }
      case "coin": {
        const data = demo ? demoDetails(id!, currency) : await coinDetails(id!, currency);
        if (!data) throw new MarketError(404);
        return NextResponse.json({ data, source });
      }
      case "history": {
        const data = demo ? demoHistory(id!, currency, range) : await coinHistory(id!, currency, range);
        return NextResponse.json({ data, source });
      }
      case "search": {
        const term = (params.get("q") || "").trim().toLowerCase().slice(0, 70);
        const data = term.length < 2 ? [] : demo
          ? demoMarket(currency).coins.filter((coin) => coin.name.toLowerCase().includes(term) || coin.symbol.toLowerCase().includes(term)).slice(0, 12)
          : await coinSearch(term);
        return NextResponse.json({ data, source });
      }
      case "trending":
        return NextResponse.json({
          data: demo ? demoMarket(currency).coins.filter((coin) => ["sui", "solana", "bitcoin", "aave"].includes(coin.id)) : await trending(), source,
        });
      default:
        return NextResponse.json({ error: "Unknown market view." }, { status: 400 });
    }
  } catch (error) {
    const status = error instanceof MarketError && [404, 429].includes(error.status) ? error.status : 503;
    const message = error instanceof MarketError ? error.message : "Market data is temporarily unavailable.";
    return NextResponse.json({ error: message }, { status });
  }
}
