import Link from "next/link";
import { getCategories, type CategoryListItem } from "@/lib/api";
import { formatCompactCurrency } from "@/lib/format";
import PercentChange from "@/components/PercentChange";

export const revalidate = 600;

export const metadata = {
  title: "All Categories | Coin Atlas",
  description:
    "Browse every cryptocurrency category tracked by Coin Atlas, ranked by market capitalization.",
};

export default async function CategoriesPage() {
  let cats: CategoryListItem[] = [];
  let error: string | null = null;
  try {
    cats = await getCategories();
  } catch (e) {
    error = (e as Error).message;
    cats = [];
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Cryptocurrencies
        </Link>{" "}
        <span className="mx-1">/</span> <span>Categories</span>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-3">
        All Categories
      </h1>
      <p className="text-sm text-[var(--text-muted)] mt-1">
        {cats?.length ?? 0} sectors tracked, sorted by total market cap.
      </p>

      {error && (
        <div className="mt-4 rounded-xl border border-negative/30 bg-negative/10 text-negative px-4 py-3 text-sm">
          Couldn&rsquo;t load categories ({error}).
        </div>
      )}

      <div className="mt-5 rounded-xl border border-[var(--border)] overflow-hidden bg-[var(--bg)]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[var(--text-muted)] text-xs">
              <tr>
                <th className="px-4 py-3 text-left font-medium">#</th>
                <th className="px-4 py-3 text-left font-medium">Category</th>
                <th className="px-4 py-3 text-right font-medium">Market Cap</th>
                <th className="px-4 py-3 text-right font-medium">24h Vol</th>
                <th className="px-4 py-3 text-right font-medium">24h Change</th>
                <th className="px-4 py-3 text-left font-medium hidden md:table-cell">
                  Top coins
                </th>
              </tr>
            </thead>
            <tbody>
              {(cats ?? []).map((c, i) => (
                <tr
                  key={c.id}
                  className="border-t border-[var(--border)] hover:bg-[var(--bg-subtle)] transition-colors"
                >
                  <td className="px-4 py-3 text-[var(--text-muted)] text-xs tabular-nums">
                    {i + 1}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/category/${c.id}`}
                      className="font-semibold hover:text-brand-600"
                    >
                      {c.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {formatCompactCurrency(c.market_cap)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {formatCompactCurrency(c.volume_24h)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <PercentChange value={c.market_cap_change_24h} />
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <div className="flex -space-x-1.5">
                      {(c.top_3_coins ?? []).slice(0, 3).map((img, idx) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={idx}
                          src={img}
                          alt=""
                          width={20}
                          height={20}
                          className="rounded-full ring-2 ring-[var(--bg)]"
                          loading="lazy"
                        />
                      ))}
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
