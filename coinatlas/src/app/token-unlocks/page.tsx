import Link from "next/link";
import { getMarkets, type Coin } from "@/lib/api";
import { formatCompactCurrency, formatNumber, formatPercent } from "@/lib/format";

export const revalidate = 600;

export const metadata = {
  title: "Token Unlocks | Coin Atlas",
  description:
    "Track coins by circulating supply vs. max supply to understand upcoming inflation pressure.",
};

export default async function TokenUnlocksPage() {
  let coins: Coin[] = [];
  let error: string | null = null;
  try {
    coins = await getMarkets(1, 100);
  } catch (e) {
    error = (e as Error).message;
    coins = [];
  }

  const ranked = (coins ?? [])
    .filter(
      (c) =>
        c.max_supply && c.circulating_supply && c.max_supply > c.circulating_supply
    )
    .map((c) => {
      const remaining = (c.max_supply as number) - c.circulating_supply;
      const remainingPct = (remaining / (c.max_supply as number)) * 100;
      const fdv = c.fully_diluted_valuation ?? 0;
      const unlockValue = (remaining / (c.max_supply as number)) * fdv;
      return { coin: c, remaining, remainingPct, unlockValue };
    })
    .sort((a, b) => b.unlockValue - a.unlockValue)
    .slice(0, 50);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Cryptocurrencies
        </Link>{" "}
        <span className="mx-1">/</span> <span>Token Unlocks</span>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-3">
        Token Unlocks
      </h1>
      <p className="text-sm text-[var(--text-muted)] mt-1 max-w-2xl">
        Top assets ranked by the dollar value of supply still locked. Higher
        values indicate larger potential future dilution as remaining tokens
        enter circulation.
      </p>

      {error && (
        <div className="mt-4 rounded-xl border border-negative/30 bg-negative/10 text-negative px-4 py-3 text-sm">
          Couldn&rsquo;t load token data ({error}).
        </div>
      )}

      <div className="mt-5 rounded-xl border border-[var(--border)] overflow-hidden bg-[var(--bg)]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[var(--text-muted)] text-xs">
              <tr>
                <th className="px-4 py-3 text-left font-medium">#</th>
                <th className="px-4 py-3 text-left font-medium">Coin</th>
                <th className="px-4 py-3 text-right font-medium">
                  Circulating
                </th>
                <th className="px-4 py-3 text-right font-medium">Max Supply</th>
                <th className="px-4 py-3 text-right font-medium">% Locked</th>
                <th className="px-4 py-3 text-right font-medium">
                  Locked Value
                </th>
                <th className="px-4 py-3 font-medium">Supply Progress</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((r, i) => (
                <tr
                  key={r.coin.id}
                  className="border-t border-[var(--border)] hover:bg-[var(--bg-subtle)] transition-colors"
                >
                  <td className="px-4 py-3 text-[var(--text-muted)] text-xs tabular-nums">
                    {i + 1}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/coin/${r.coin.id}`}
                      className="flex items-center gap-2.5"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={r.coin.image}
                        alt=""
                        width={24}
                        height={24}
                        className="rounded-full"
                        loading="lazy"
                      />
                      <span className="font-semibold">{r.coin.name}</span>
                      <span className="text-xs text-[var(--text-muted)] uppercase">
                        {r.coin.symbol}
                      </span>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {formatNumber(r.coin.circulating_supply)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {formatNumber(r.coin.max_supply ?? 0)}
                  </td>
                  <td className="px-4 py-3 text-right font-medium tabular-nums text-orange-500">
                    {formatPercent(r.remainingPct, 1)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {formatCompactCurrency(r.unlockValue)}
                  </td>
                  <td className="px-4 py-3 w-48">
                    <div className="h-2 rounded-full bg-[var(--bg-muted)] overflow-hidden">
                      <div
                        className="h-full bg-brand-500"
                        style={{
                          width: `${100 - r.remainingPct}%`,
                        }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
