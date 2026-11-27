import Link from "next/link";
import { getTrending } from "@/lib/api";
import PercentChange from "./PercentChange";

export default async function TrendingStrip() {
  let items: Awaited<ReturnType<typeof getTrending>>["coins"] = [];
  try {
    const data = await getTrending();
    items = data.coins.slice(0, 7);
  } catch {
    return null;
  }

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-500">
            <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>
          <h2 className="font-semibold">Trending</h2>
          <span className="text-xs text-[var(--text-muted)]">Most searched in the last 24h</span>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-3 min-w-max">
            {items.map(({ item }, i) => {
              const pct = item.data?.price_change_percentage_24h?.usd;
              return (
                <Link
                  key={item.id}
                  href={`/coin/${item.id}`}
                  className="group flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 min-w-[220px] hover:border-brand-400 hover:shadow-card transition-all"
                >
                  <span className="text-xs font-semibold text-[var(--text-muted)] w-4">
                    {i + 1}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.thumb}
                    alt=""
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-medium truncate">
                      {item.name}
                    </span>
                    <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)]">
                      {item.symbol}
                    </span>
                  </div>
                  <div className="ml-auto text-right">
                    {typeof pct === "number" && (
                      <PercentChange value={pct} className="text-xs" />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
