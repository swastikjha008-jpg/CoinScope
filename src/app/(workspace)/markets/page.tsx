import type { Metadata } from "next";
import { Dashboard } from "@/components/dashboard/dashboard";

export const metadata: Metadata = { title: "Markets" };

export default function MarketsPage() {
  return <Dashboard/>;
}
