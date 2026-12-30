import Link from "next/link";

export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M25 7.1A12.6 12.6 0 1 0 25 24.9" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"/>
      <path d="m8.7 20 5.6-5.1 4.5 2.1 5.8-5.7m-4.6 0h4.6v4.5" stroke="currentColor" strokeWidth="2.35" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="CoinScope home">
      <span className="brand-icon"><BrandMark size={24}/></span>
      <span>CoinScope<span className="brand-period">.</span></span>
    </Link>
  );
}
