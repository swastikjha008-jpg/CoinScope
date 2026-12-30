import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand/brand";

export default function NotFound() {
  return <main id="main" className="wrap not-found"><Brand/><h1>Page not found</h1><p>Find a cryptocurrency from the markets dashboard.</p><Link className="button primary" href="/markets">Explore Markets <ArrowUpRight size={17}/></Link></main>;
}
