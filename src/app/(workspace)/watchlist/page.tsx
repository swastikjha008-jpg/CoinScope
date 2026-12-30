import type { Metadata } from "next";
import { Watchlist } from "@/components/market/watchlist";

export const metadata: Metadata = { title: "Watchlist" };

export default function WatchlistPage() {
  return <Watchlist/>;
}
