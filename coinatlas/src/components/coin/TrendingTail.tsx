import Link from "next/link";
import { getTrending } from "@/lib/api";
import { formatCurrency } from "@/lib/format";
import PercentChange from "@/components/PercentChange";

export default async function TrendingTail() {
  let items: Awaited<ReturnType<typeof getTrending>>["coins"] = [];
  try {
    const t = await getTrending();
    items = t.coins.slice(0, 6);
  } catch {
    return null;
  }
  if (items.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold">Trending</h2>
      <p className="text-sm text-[var(--text-muted)] mt-1">
        Most-searched coins right now on Coin Atlas.
      </p>
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {items.map(({ item }) => {
          const price = item.data?.price ?? 0;
          const pct = item.data?.price_change_percentage_24h?.usd ?? 0;
          return (
            <Link
              key={item.id}
              href={`/coin/${item.id}`}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--bg-subtle)] hover:border-brand-400 transition-colors p-4 min-w-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.large || item.small || item.thumb}
                alt=""
                width={28}
                height={28}
                className="rounded-full"
              />
              <div className="mt-2 font-semibold truncate">{item.name}</div>
              <div className="text-xs text-[var(--text-muted)] uppercase">
                {item.symbol}
              </div>
              <div className="mt-2 font-semibold tabular-nums">
                {formatCurrency(price)}
              </div>
              <div className="mt-0.5">
                <PercentChange value={pct} />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
