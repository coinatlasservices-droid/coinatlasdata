import { Suspense } from "react";
import { getMarkets, getTrending, type Coin } from "@/lib/api";
import {
  getFeaturedCoins,
  prioritizeFeatured,
} from "@/lib/featuredCoins";
import StatCards from "@/components/StatCards";
import InsightPills from "@/components/InsightPills";
import CategoryTabs from "@/components/CategoryTabs";
import CoinsTable from "@/components/CoinsTable";
import Pagination from "@/components/Pagination";

export const revalidate = 60;

type SearchParams = {
  page?: string;
  view?: string;
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams> | SearchParams;
}) {
  const sp = await Promise.resolve(searchParams);
  const page = Math.max(1, parseInt(sp.page ?? "1", 10) || 1);
  const view = sp.view;

  let coins: Coin[] = [];
  let error: string | null = null;

  try {
    const featuredPromise = getFeaturedCoins();

    if (view === "trending") {
      const trending = await getTrending();
      const ids = trending.coins
        .map((c) => c.item.id)
        .filter(Boolean)
        .join(",");
      const params = new URLSearchParams({
        vs_currency: "usd",
        ids,
        order: "market_cap_desc",
        per_page: "50",
        page: "1",
        sparkline: "true",
        price_change_percentage: "1h,24h,7d",
      });
      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?${params}`,
        { next: { revalidate: 120 }, headers: { accept: "application/json" } }
      );
      coins = res.ok ? ((await res.json()) as Coin[]) : [];
      coins = prioritizeFeatured(coins, await featuredPromise);
    } else if (view === "new") {
      // Show pages further down as a proxy for "recently added"
      coins = await getMarkets(page, 50);
    } else {
      coins = await getMarkets(page, 50);
      // Pin ATC, USDA, ILUC, MAX at the top of page 1 (ATC = #1).
      if (page === 1 && (!view || view === "all")) {
        coins = prioritizeFeatured(coins, await featuredPromise);
      } else if (page === 1 && (view === "watchlist" || view === "gainers" || view === "losers")) {
        // Include featured assets in these views without forcing rank order.
        const featured = await featuredPromise;
        const ids = new Set(coins.map((c) => c.id));
        coins = [...featured.filter((c) => !ids.has(c.id)), ...coins];
      }
    }
  } catch (e) {
    error = (e as Error).message;
    coins = [];
  }

  return (
    <>
      <Suspense fallback={null}>
        <StatCards />
      </Suspense>

      <Suspense fallback={null}>
        <InsightPills />
      </Suspense>

      <Suspense fallback={null}>
        <CategoryTabs />
      </Suspense>

      {error && (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="rounded-xl border border-negative/30 bg-negative/10 text-negative px-4 py-3 text-sm">
            Couldn't load market data right now ({error}). The public CoinGecko
            API may be rate-limited — please refresh in a moment.
          </div>
        </div>
      )}

      <CoinsTable coins={coins ?? []} view={view} />

      {!view && (
        <Pagination
          page={page}
          totalPages={20}
          hasNext={(coins?.length ?? 0) >= 50}
        />
      )}
    </>
  );
}
