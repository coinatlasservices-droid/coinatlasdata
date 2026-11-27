import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CoinGeckoNotFoundError,
  getCoin,
  getCoinChart,
  getCoinTickers,
  type CoinDetail,
} from "@/lib/api";
import {
  getFeaturedCoinDetail,
  isFeaturedId,
} from "@/lib/featuredCoins";
import AutoRetry from "@/components/coin/AutoRetry";
import { formatCurrency } from "@/lib/format";
import CoinHero from "@/components/coin/CoinHero";
import CoinTabs, { type CoinTab } from "@/components/coin/CoinTabs";
import CoinChartPanel from "@/components/coin/CoinChartPanel";
import CoinMarkets from "@/components/coin/CoinMarkets";
import CoinAbout from "@/components/coin/CoinAbout";
import CoinFAQ from "@/components/coin/CoinFAQ";
import CoinSeoBlurb from "@/components/coin/CoinSeoBlurb";
import GlobalFiatPrices from "@/components/coin/GlobalFiatPrices";
import TrendingTail from "@/components/coin/TrendingTail";
import RelatedPages from "@/components/coin/RelatedPages";
import CommunitySentiment from "@/components/coin/CommunitySentiment";

export const revalidate = 120;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }> | { id: string };
}) {
  const { id } = await Promise.resolve(params);
  try {
    const coin =
      (await getFeaturedCoinDetail(id)) ?? (await getCoin(id));
    return {
      title: `${coin.name} Price (${coin.symbol.toUpperCase()}) — Live Chart & Market Cap | Coin Atlas`,
      description: `Live ${coin.name} (${coin.symbol.toUpperCase()}) price, market cap, charts, exchanges, and stats. ${coin.name} is currently ${formatCurrency(coin.market_data.current_price.usd)}.`,
    };
  } catch {
    return { title: `${id} | Coin Atlas` };
  }
}

export default async function CoinPage({
  params,
}: {
  params: Promise<{ id: string }> | { id: string };
}) {
  const { id } = await Promise.resolve(params);

  let coin: CoinDetail;
  const featured = await getFeaturedCoinDetail(id);
  if (featured) {
    coin = featured;
  } else {
    try {
      coin = await getCoin(id);
    } catch (err) {
      if (err instanceof CoinGeckoNotFoundError) {
        return notFound();
      }
      return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="text-5xl mb-2">⚠</div>
          <h1 className="text-2xl font-semibold mb-2">
            Couldn't load this coin right now
          </h1>
          <p className="text-[var(--text-muted)] mb-6">
            The market data provider is rate-limiting us. We'll try again
            automatically in a moment.
          </p>
          <div className="flex flex-col items-center gap-3">
            <Link
              href={`/coin/${id}`}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-500 text-white font-medium hover:bg-brand-600 transition-colors"
            >
              Retry now
            </Link>
            <AutoRetry initialDelay={4} maxAttempts={5} />
          </div>
        </div>
      );
    }
  }

  const [chart, tickersData] = await Promise.all([
    isFeaturedId(id)
      ? Promise.resolve({ prices: [] as [number, number][], market_caps: [] as [number, number][] })
      : getCoinChart(id, 1).catch(() => ({ prices: [], market_caps: [] })),
    isFeaturedId(id)
      ? Promise.resolve({
          name: id,
          tickers: [
            {
              base: coin.symbol.toUpperCase(),
              target: "USDA",
              market: {
                name: "Atlantis Exchange Pro",
                identifier: "atlantispro",
                has_trading_incentive: false,
              },
              last: coin.market_data.current_price.usd,
              volume: coin.market_data.total_volume.usd,
              converted_last: { btc: 0, eth: 0, usd: coin.market_data.current_price.usd },
              converted_volume: { btc: 0, eth: 0, usd: coin.market_data.total_volume.usd },
              trust_score: "green" as const,
              bid_ask_spread_percentage: 0.1,
              timestamp: new Date().toISOString(),
              last_traded_at: new Date().toISOString(),
              last_fetch_at: new Date().toISOString(),
              is_anomaly: false,
              is_stale: false,
              trade_url: `https://atlantispro.io/spot/${coin.symbol.toUpperCase()}_USDA`,
              token_info_url: null,
              coin_id: coin.id,
            },
          ],
        })
      : getCoinTickers(id).catch(() => ({ name: id, tickers: [] })),
  ]);

  const tabs: CoinTab[] = [
    {
      key: "chart",
      label: "Chart",
      content: (
        <CoinChartPanel
          coinId={coin.id}
          initialPrices={chart.prices}
          initialMarketCaps={chart.market_caps}
          initialDays={1}
        />
      ),
    },
    {
      key: "markets",
      label: "Markets",
      content: (
        <Suspense
          fallback={
            <div className="text-sm text-[var(--text-muted)]">
              Loading markets…
            </div>
          }
        >
          <CoinMarkets id={coin.id} />
        </Suspense>
      ),
    },
    {
      key: "about",
      label: "About",
      content: <CoinAbout coin={coin} />,
    },
    {
      key: "faq",
      label: "FAQ",
      content: <CoinFAQ coin={coin} tickers={tickersData.tickers} />,
    },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-6">
      <nav className="text-sm text-[var(--text-muted)] mb-4">
        <Link href="/" className="hover:text-[var(--text)]">
          Cryptocurrencies
        </Link>{" "}
        <span className="mx-1">/</span>{" "}
        <span className="text-[var(--text)] font-medium">{coin.name}</span>
      </nav>

      <CoinHero coin={coin} />

      <div className="mt-6 grid lg:grid-cols-[1fr_300px] gap-6">
        <div className="min-w-0">
          <CoinTabs tabs={tabs} />
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-brand-400/40 bg-gradient-to-br from-brand-50 to-[var(--bg)] dark:from-brand-900/20 dark:to-[var(--bg)] p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-700 dark:text-brand-300">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z" />
              </svg>
              Hot Topic
            </div>
            <p className="mt-2 text-sm font-semibold leading-snug">
              {coin.name} momentum: tap into our live signals
            </p>
            <p className="mt-1.5 text-xs text-[var(--text-muted)] leading-relaxed">
              Atlas AI summarizes price action, volume changes, and recent
              project news for {coin.symbol.toUpperCase()} in one place.
            </p>
            <button
              type="button"
              className="mt-3 inline-flex items-center px-3 py-1.5 rounded-md bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold transition-colors"
            >
              Open Atlas AI →
            </button>
          </div>

          <CommunitySentiment id={coin.id} />

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
            <div className="text-xs font-bold uppercase tracking-wide text-[var(--text-muted)] mb-2">
              At a glance
            </div>
            <ul className="space-y-2.5 text-sm">
              <li className="flex justify-between">
                <span className="text-[var(--text-muted)]">24h High</span>
                <span className="font-semibold tabular-nums">
                  {formatCurrency(coin.market_data.high_24h.usd)}
                </span>
              </li>
              <li className="flex justify-between">
                <span className="text-[var(--text-muted)]">24h Low</span>
                <span className="font-semibold tabular-nums">
                  {formatCurrency(coin.market_data.low_24h.usd)}
                </span>
              </li>
              <li className="flex justify-between">
                <span className="text-[var(--text-muted)]">All-time high</span>
                <span className="font-semibold tabular-nums">
                  {formatCurrency(coin.market_data.ath.usd)}
                </span>
              </li>
              <li className="flex justify-between">
                <span className="text-[var(--text-muted)]">All-time low</span>
                <span className="font-semibold tabular-nums">
                  {formatCurrency(coin.market_data.atl.usd)}
                </span>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      <Suspense fallback={null}>
        <GlobalFiatPrices id={coin.id} symbol={coin.symbol} />
      </Suspense>

      <RelatedPages coin={coin} />

      <CoinSeoBlurb coin={coin} />

      <Suspense fallback={null}>
        <TrendingTail />
      </Suspense>
    </div>
  );
}
