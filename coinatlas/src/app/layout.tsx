import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatusBar from "@/components/StatusBar";
import AskAtlasAI from "@/components/AskAtlasAI";
import ThemeScript from "@/components/ThemeScript";
import PriceTicker from "@/components/PriceTicker";
import CoinDetailPanel from "@/components/CoinDetailPanel";

export const metadata: Metadata = {
  title: "CoinAtlas — Cryptocurrency Prices, Charts & Market Cap",
  description:
    "Live cryptocurrency prices, market capitalization, charts, and 24h volume for thousands of coins.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link
          rel="preconnect"
          href="https://api.coingecko.com"
          crossOrigin=""
        />
        <link
          rel="preconnect"
          href="https://assets.coingecko.com"
          crossOrigin=""
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased pb-9">
        <Header />
        <Suspense fallback={null}>
          <PriceTicker />
        </Suspense>
        <Suspense fallback={null}>
          <CoinDetailPanel />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        <AskAtlasAI />
        <StatusBar />
      </body>
    </html>
  );
}
