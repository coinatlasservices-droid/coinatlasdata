import Link from "next/link";
import { getMarketsByCategory, type Coin } from "@/lib/api";
import CoinsTable from "@/components/CoinsTable";

export const revalidate = 600;

export const metadata = {
  title: "Yield | Coin Atlas",
  description:
    "Yield-bearing assets, liquid staking tokens, and DeFi yield protocols tracked by market cap.",
};

export default async function YieldPage() {
  let coins: Coin[] = [];
  let error: string | null = null;
  try {
    coins = await getMarketsByCategory("yield-aggregator", 1, 100);
    if (!coins || coins.length === 0) {
      coins = await getMarketsByCategory("decentralized-finance-defi", 1, 100);
    }
  } catch (e) {
    error = (e as Error).message;
    coins = [];
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Cryptocurrencies
        </Link>{" "}
        <span className="mx-1">/</span> <span>Yield</span>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-3">
        Yield
      </h1>
      <p className="text-sm text-[var(--text-muted)] mt-1 max-w-2xl">
        Yield aggregators, liquid staking tokens, and major DeFi protocols
        ranked by market cap. Click any asset to see its current price, chart,
        and project info.
      </p>

      {error && (
        <div className="mt-4 rounded-xl border border-negative/30 bg-negative/10 text-negative px-4 py-3 text-sm">
          Couldn&rsquo;t load yield assets ({error}).
        </div>
      )}

      <CoinsTable coins={coins ?? []} />
    </div>
  );
}
