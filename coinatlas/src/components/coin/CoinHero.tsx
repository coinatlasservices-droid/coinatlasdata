import type { CoinDetail } from "@/lib/api";
import {
  formatCompactCurrency,
  formatCurrency,
  formatNumber,
} from "@/lib/format";
import { getAtlantisBuyUrl } from "@/lib/atlantisTrade";
import PercentChange from "@/components/PercentChange";
import WatchlistButton from "@/components/WatchlistButton";

type Props = {
  coin: CoinDetail;
};

export default function CoinHero({ coin }: Props) {
  const md = coin.market_data;
  const price = md.current_price.usd;
  const pct24 = md.price_change_percentage_24h_in_currency?.usd ?? 0;
  const stats: { label: string; value: string; note?: string }[] = [
    { label: "Market cap", value: formatCompactCurrency(md.market_cap.usd) },
    {
      label: "Volume (24h)",
      value: formatCompactCurrency(md.total_volume.usd),
    },
    {
      label: "Vol / Mkt Cap",
      value:
        md.market_cap.usd > 0
          ? `${((md.total_volume.usd / md.market_cap.usd) * 100).toFixed(2)}%`
          : "—",
    },
    {
      label: "FDV",
      value: formatCompactCurrency(md.fully_diluted_valuation?.usd ?? null),
    },
    {
      label: "Total supply",
      value: md.total_supply
        ? `${formatNumber(md.total_supply)} ${coin.symbol.toUpperCase()}`
        : "—",
    },
    {
      label: "Max supply",
      value: md.max_supply ? formatNumber(md.max_supply) : "∞",
    },
    {
      label: "Circulating supply",
      value: `${formatNumber(md.circulating_supply)} ${coin.symbol.toUpperCase()}`,
    },
    {
      label: "All-time high",
      value: formatCurrency(md.ath.usd),
      note: new Date(md.ath_date.usd).toLocaleDateString(),
    },
  ];

  // simple "profile completeness" heuristic for the progress bar
  const profileSignals = [
    !!coin.description?.en,
    !!coin.links?.homepage?.[0],
    !!coin.links?.twitter_screen_name,
    !!coin.links?.subreddit_url,
    !!coin.links?.blockchain_site?.filter(Boolean)?.length,
    !!coin.categories?.length,
    !!md.max_supply,
    !!md.ath.usd,
  ];
  const profileScore = Math.round(
    (profileSignals.filter(Boolean).length / profileSignals.length) * 100
  );

  return (
    <div className="grid lg:grid-cols-[300px_1fr] gap-6">
      <aside className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 shadow-card">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coin.image.large}
            alt=""
            width={36}
            height={36}
            className="rounded-full"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-bold truncate">{coin.name}</span>
              <span className="text-xs uppercase text-[var(--text-muted)]">
                {coin.symbol}
              </span>
              {coin.market_cap_rank && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-[var(--bg-muted)] font-semibold">
                  #{coin.market_cap_rank}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 mt-1.5 text-[var(--text-muted)]">
              <WatchlistButton id={coin.id} compact />
              <button
                type="button"
                aria-label="Share"
                className="inline-flex items-center justify-center w-6 h-6 rounded-md hover:bg-[var(--bg-muted)]"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-3xl font-bold tabular-nums">
            {formatCurrency(price)}
          </div>
          <div className="mt-1 flex items-center gap-2">
            <PercentChange value={pct24} />
            <span className="text-xs text-[var(--text-muted)]">(24h)</span>
          </div>
        </div>

        <dl className="mt-5 divide-y divide-[var(--border)] text-sm">
          {stats.map((s) => (
            <div key={s.label} className="flex items-baseline justify-between py-2.5">
              <dt className="text-[var(--text-muted)] text-xs uppercase tracking-wide">
                {s.label}
              </dt>
              <dd className="text-right font-semibold tabular-nums">
                {s.value}
                {s.note && (
                  <div className="text-[10px] font-normal text-[var(--text-muted)] mt-0.5">
                    {s.note}
                  </div>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-3">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1.5">
            <span className="uppercase tracking-wide">Profile score</span>
            <span className="font-semibold tabular-nums text-[var(--text)]">
              {profileScore}%
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--bg-muted)] overflow-hidden">
            <div
              className="h-full bg-positive"
              style={{ width: `${profileScore}%` }}
            />
          </div>
        </div>
      </aside>

      <div className="flex flex-col gap-3 min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {coin.name} Price ({coin.symbol.toUpperCase()})
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Live {coin.symbol.toUpperCase()} price, market cap, charts, and
              market data.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-orange-500/15 text-orange-600 dark:text-orange-300 text-sm font-semibold hover:bg-orange-500/25 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
              </svg>
              Boost
            </button>
            <a
              href={getAtlantisBuyUrl({ id: coin.id, symbol: coin.symbol })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold transition-colors"
            >
              Buy {coin.symbol.toUpperCase()}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
