import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoinDetails } from "@/components/market/coin-details";
import { validId } from "@/lib/api/normalize";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return { title: validId(id) ? id.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ") : "Coin details" };
}

export default async function CoinPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!validId(id)) notFound();
  return <CoinDetails key={id} id={id}/>;
}
