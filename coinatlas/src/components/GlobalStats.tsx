import { getGlobal } from "@/lib/api";
import { formatCompactCurrency, formatNumber } from "@/lib/format";
import PercentChange from "./PercentChange";

export default async function GlobalStats() {
  let data: Awaited<ReturnType<typeof getGlobal>>["data"] | null = null;
  try {
    const g = await getGlobal();
    data = g.data;
  } catch {
    return null;
  }

  const btcDom = data.market_cap_percentage.btc;
  const ethDom = data.market_cap_percentage.eth;

  const items = [
    {
      label: "Cryptocurrencies",
      value: formatNumber(data.active_cryptocurrencies),
    },
    {
      label: "Markets",
      value: formatNumber(data.markets),
    },
    {
      label: "Market Cap",
      value: formatCompactCurrency(data.total_market_cap.usd),
      pct: data.market_cap_change_percentage_24h_usd,
    },
    {
      label: "24h Volume",
      value: formatCompactCurrency(data.total_volume.usd),
    },
    {
      label: "BTC Dominance",
      value: `${btcDom?.toFixed(1)}%`,
    },
    {
      label: "ETH Dominance",
      value: `${ethDom?.toFixed(1)}%`,
    },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-6 text-sm whitespace-nowrap">
          {items.map((it) => (
            <div key={it.label} className="flex items-center gap-1.5">
              <span className="text-[var(--text-muted)]">{it.label}:</span>
              <span className="font-semibold">{it.value}</span>
              {typeof it.pct === "number" && (
                <PercentChange value={it.pct} className="text-xs" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
