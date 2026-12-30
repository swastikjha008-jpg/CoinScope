import type { Metadata } from "next";
import { DailyMovers } from "@/components/market/daily-movers";

export const metadata: Metadata = {
  title: "Daily Movers",
  description: "See the largest 24-hour gains and losses across the cryptocurrency market.",
};

export default function MoversPage() {
  return <DailyMovers/>;
}
