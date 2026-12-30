import type { Metadata } from "next";
import { connection } from "next/server";
import { ResearchChat } from "@/components/research/research-chat";
import { researchConfigured } from "@/lib/api/openrouter";

export const metadata: Metadata = {
  title: "AI Research",
  description: "Research stocks, earnings and cryptocurrencies with CoinScope and OpenRouter.",
};

export default async function ResearchPage() {
  await connection();
  return <ResearchChat configured={researchConfigured()}/>;
}
