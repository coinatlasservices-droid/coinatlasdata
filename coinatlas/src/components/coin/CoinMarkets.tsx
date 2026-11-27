import { getCoinTickers, type Ticker } from "@/lib/api";
import { formatCompactCurrency, formatCurrency } from "@/lib/format";

type Props = {
  id: string;
};

const trustDot: Record<string, string> = {
  green: "bg-positive",
  yellow: "bg-yellow-400",
  red: "bg-negative",
};

export default async function CoinMarkets({ id }: Props) {
  let tickers: Ticker[] = [];
  let error: string | null = null;
  try {
    const data = await getCoinTickers(id);
    tickers = data.tickers ?? [];
  } catch (e) {
    error = (e as Error).message;
  }

  const top = tickers
    .filter((t) => !t.is_anomaly && !t.is_stale)
    .slice(0, 30);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-lg font-bold">Markets</h2>
          <p className="text-sm text-[var(--text-muted)]">
            Top exchanges trading this asset, ranked by 24h volume.
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-negative/30 bg-negative/10 text-negative px-4 py-3 text-sm">
          Couldn&rsquo;t load market data ({error}).
        </div>
      )}

      <div className="rounded-xl border border-[var(--border)] overflow-hidden bg-[var(--bg)]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[var(--text-muted)] text-xs">
              <tr>
                <th className="px-3 py-3 text-left font-medium w-10">#</th>
                <th className="px-3 py-3 text-left font-medium">Exchange</th>
                <th className="px-3 py-3 text-left font-medium">Pair</th>
                <th className="px-3 py-3 text-right font-medium">Price</th>
                <th className="px-3 py-3 text-right font-medium">+2% Depth</th>
                <th className="px-3 py-3 text-right font-medium">Volume (24h)</th>
                <th className="px-3 py-3 text-left font-medium">Trust</th>
              </tr>
            </thead>
            <tbody>
              {top.map((t, i) => {
                const pair = `${t.base}/${t.target}`;
                return (
                  <tr
                    key={`${t.market.identifier}-${pair}-${i}`}
                    className="border-t border-[var(--border)] hover:bg-[var(--bg-subtle)]"
                  >
                    <td className="px-3 py-3 text-[var(--text-muted)] text-xs">
                      {i + 1}
                    </td>
                    <td className="px-3 py-3">
                      {t.trade_url ? (
                        <a
                          href={t.trade_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold hover:text-brand-600"
                        >
                          {t.market.name}
                        </a>
                      ) : (
                        <span className="font-semibold">{t.market.name}</span>
                      )}
                    </td>
                    <td className="px-3 py-3 font-mono text-xs">{pair}</td>
                    <td className="px-3 py-3 text-right tabular-nums">
                      {formatCurrency(t.converted_last.usd)}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-[var(--text-muted)]">
                      {t.bid_ask_spread_percentage
                        ? `${t.bid_ask_spread_percentage.toFixed(2)}%`
                        : "—"}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums">
                      {formatCompactCurrency(t.converted_volume.usd)}
                    </td>
                    <td className="px-3 py-3">
                      <span className="inline-flex items-center gap-1.5 text-xs">
                        <span
                          className={`inline-block w-2 h-2 rounded-full ${
                            trustDot[t.trust_score ?? ""] ?? "bg-[var(--text-muted)]"
                          }`}
                        />
                        {t.trust_score
                          ? t.trust_score[0].toUpperCase() +
                            t.trust_score.slice(1)
                          : "Unknown"}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {top.length === 0 && !error && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-[var(--text-muted)]"
                  >
                    No active market pairs found for this asset.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
