import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { AppProviders } from "@/providers/app-providers";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CoinScope — See the market clearly", template: "%s | CoinScope" },
  description: "Explore crypto markets, see what moves prices, and keep the coins you follow in focus.",
  applicationName: "CoinScope",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={GeistSans.variable + " " + GeistMono.variable}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
