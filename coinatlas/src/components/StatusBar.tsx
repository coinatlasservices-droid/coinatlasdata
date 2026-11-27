import Link from "next/link";
import { getGlobal, type GlobalStats } from "@/lib/api";
import { formatCompactCurrency, formatNumber } from "@/lib/format";

export default async function StatusBar() {
  let g: GlobalStats;
  try {
    g = await getGlobal();
  } catch {
    return null;
  }
  const d = g.data;

  const items = [
    { l: "Coins", v: formatNumber(d.active_cryptocurrencies) },
    { l: "Exchanges", v: formatNumber(d.markets) },
    {
      l: "Market Cap",
      v: formatCompactCurrency(d.total_market_cap.usd),
      pct: d.market_cap_change_percentage_24h_usd,
    },
    {
      l: "24h Vol",
      v: formatCompactCurrency(d.total_volume.usd),
    },
    {
      l: "BTC",
      v: `${d.market_cap_percentage.btc?.toFixed(1)}%`,
    },
    {
      l: "ETH",
      v: `${d.market_cap_percentage.eth?.toFixed(1)}%`,
    },
  ];

  return (
    <div className="fixed bottom-0 inset-x-0 z-30 border-t border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md text-xs">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center gap-5 overflow-x-auto no-scrollbar whitespace-nowrap">
        {items.map((it) => (
          <div key={it.l} className="flex items-center gap-1.5">
            <span className="text-[var(--text-muted)]">{it.l}:</span>
            <span className="font-semibold tabular-nums">{it.v}</span>
            {typeof it.pct === "number" && (
              <span
                className={
                  it.pct >= 0
                    ? "text-positive font-medium"
                    : "text-negative font-medium"
                }
              >
                {it.pct >= 0 ? "▲" : "▼"} {Math.abs(it.pct).toFixed(2)}%
              </span>
            )}
          </div>
        ))}

        <div className="ml-auto flex items-center gap-3 pl-4">
          <Link
            href="/get-listed"
            className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors font-medium"
          >
            Get listed
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
              <path
                d="M2 3.5 5 6.5 8 3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </Link>
          <Link
            href="/api"
            className="text-brand-500 hover:text-brand-600 transition-colors font-semibold"
          >
            API
          </Link>
        </div>
      </div>
    </div>
  );
}
