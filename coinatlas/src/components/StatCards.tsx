import { getGlobal, getFearGreed, getCoinChart } from "@/lib/api";
import { formatCompactCurrency } from "@/lib/format";
import PercentChange from "./PercentChange";
import Sparkline from "./Sparkline";
import FearGreedGauge from "./FearGreedGauge";
import AltSeasonBar from "./AltSeasonBar";

export default async function StatCards() {
  const [g, fng, btcChart] = await Promise.all([
    getGlobal().catch(() => null),
    getFearGreed(),
    getCoinChart("bitcoin", 7).catch(() => null),
  ]);

  const data = g?.data;
  const totalMc = data?.total_market_cap?.usd ?? 0;
  const mcChange = data?.market_cap_change_percentage_24h_usd ?? 0;
  const totalVol = data?.total_volume?.usd ?? 0;
  const btcDom = data?.market_cap_percentage?.btc ?? 0;
  const ethDom = data?.market_cap_percentage?.eth ?? 0;
  const btcPrices = (btcChart?.prices ?? []).map(([, v]) => v);

  // Rough Altcoin Season proxy: 0 (BTC season) → 100 (Alt season).
  // Higher altcoin dominance → higher score. Scaled around BTC dominance.
  const altScore = Math.round(
    Math.max(0, Math.min(100, ((60 - btcDom) / 30) * 100))
  );

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-5">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {/* Market Cap */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 shadow-card relative overflow-hidden">
          <div className="flex items-center gap-1 text-xs text-[var(--text-muted)] mb-1.5">
            <span>Market Cap</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
          <div className="text-base font-bold tabular-nums">
            {formatCompactCurrency(totalMc)}
          </div>
          <PercentChange value={mcChange} className="text-xs" />
          <div className="absolute right-2 bottom-2 opacity-90">
            <Sparkline data={btcPrices} width={96} height={32} />
          </div>
        </div>

        {/* 24h Volume */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 shadow-card relative overflow-hidden">
          <div className="flex items-center gap-1 text-xs text-[var(--text-muted)] mb-1.5">
            <span>24h Volume</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
          <div className="text-base font-bold tabular-nums">
            {formatCompactCurrency(totalVol)}
          </div>
          <div className="text-xs text-[var(--text-muted)] mt-0.5">
            BTC {btcDom.toFixed(1)}% · ETH {ethDom.toFixed(1)}%
          </div>
          <div className="absolute right-2 bottom-2 opacity-70">
            <Sparkline
              data={btcPrices.map((v) => -v).reverse()}
              width={96}
              height={32}
              stroke="#94a3b8"
              fill="rgba(148,163,184,0.15)"
            />
          </div>
        </div>

        {/* Fear & Greed */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 shadow-card">
          <div className="flex items-center gap-1 text-xs text-[var(--text-muted)] mb-1.5">
            <span>Fear &amp; Greed</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
          <FearGreedGauge
            value={fng?.value ?? 50}
            label={fng?.classification ?? "Neutral"}
          />
        </div>

        {/* Altcoin Season */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 shadow-card">
          <div className="flex items-center gap-1 text-xs text-[var(--text-muted)] mb-1.5">
            <span>Altcoin Season</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
          <div className="text-base font-bold tabular-nums">
            {altScore}
            <span className="text-xs text-[var(--text-muted)] font-normal">
              {" "}
              / 100
            </span>
          </div>
          <AltSeasonBar value={altScore} />
        </div>

        {/* Latest news / status */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 shadow-card col-span-2 md:col-span-3 lg:col-span-1">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1.5">
            <span className="flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-positive animate-pulse" />
              Live
            </span>
            <span>Updated now</span>
          </div>
          <div className="text-sm font-semibold leading-snug">
            {data
              ? `${data.active_cryptocurrencies.toLocaleString()} coins tracked across ${data.markets.toLocaleString()} markets`
              : "Loading market overview…"}
          </div>
          <div className="text-xs text-[var(--text-muted)] mt-1">
            Powered by CoinGecko · refreshes every 60 s
          </div>
        </div>
      </div>
    </section>
  );
}
