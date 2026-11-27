import Link from "next/link";
import { getMarketsByCategory, type Coin } from "@/lib/api";
import { findCategoryLabel } from "@/lib/categories";
import CoinsTable from "@/components/CoinsTable";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const { slug } = await Promise.resolve(params);
  const label = findCategoryLabel(slug);
  return {
    title: `${label} — Top Coins by Market Cap | Coin Atlas`,
    description: `Live prices and market data for the ${label} category.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const { slug } = await Promise.resolve(params);
  const label = findCategoryLabel(slug);

  let coins: Coin[] = [];
  let error: string | null = null;
  try {
    coins = await getMarketsByCategory(slug, 1, 100);
  } catch (e) {
    error = (e as Error).message;
    coins = [];
  }

  const empty = !error && (!coins || coins.length === 0);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Cryptocurrencies
        </Link>{" "}
        <span className="mx-1">/</span>{" "}
        <Link href="/categories" className="hover:text-[var(--text)]">
          Categories
        </Link>{" "}
        <span className="mx-1">/</span> <span>{label}</span>
      </nav>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {label}
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Live prices and market data for coins tagged
            <span className="mx-1 px-1.5 py-0.5 rounded-md bg-[var(--bg-muted)] text-[var(--text)] font-mono text-xs">
              {slug}
            </span>
            on CoinGecko.
          </p>
        </div>
        <Link
          href="/categories"
          className="text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          ← All categories
        </Link>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-negative/30 bg-negative/10 text-negative px-4 py-3 text-sm">
          Couldn&rsquo;t load this category ({error}). The CoinGecko API may be
          rate-limited — try again in a moment.
        </div>
      )}

      {empty ? (
        <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-8 text-center">
          <h2 className="text-lg font-semibold mb-2">
            No coins found in this category yet
          </h2>
          <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
            CoinGecko may not list any assets under the
            <code className="mx-1">{slug}</code>tag right now.
          </p>
          <div className="mt-4">
            <Link
              href="/categories"
              className="inline-flex items-center px-3.5 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold"
            >
              Browse all categories
            </Link>
          </div>
        </div>
      ) : (
        <CoinsTable coins={coins ?? []} />
      )}
    </div>
  );
}
