import Link from "next/link";
import { getNftList, type NftListItem } from "@/lib/api";

export const revalidate = 600;

export const metadata = {
  title: "NFT Collections | Coin Atlas",
  description: "Browse NFT collections tracked by Coin Atlas.",
};

export default async function NftsPage() {
  let nfts: NftListItem[] = [];
  let error: string | null = null;
  try {
    nfts = await getNftList();
  } catch (e) {
    error = (e as Error).message;
    nfts = [];
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Cryptocurrencies
        </Link>{" "}
        <span className="mx-1">/</span> <span>NFTs</span>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-3">
        NFT Collections
      </h1>
      <p className="text-sm text-[var(--text-muted)] mt-1">
        A live sample of NFT collections indexed by CoinGecko.
      </p>

      {error && (
        <div className="mt-4 rounded-xl border border-negative/30 bg-negative/10 text-negative px-4 py-3 text-sm">
          Couldn&rsquo;t load NFT list ({error}).
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {(nfts ?? []).map((n) => (
          <a
            key={n.id}
            href={`https://www.coingecko.com/en/nft/${n.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 hover:border-brand-400 hover:shadow-card transition-all"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="font-semibold truncate">{n.name}</div>
                <div className="text-xs text-[var(--text-muted)] uppercase mt-0.5">
                  {n.symbol}
                </div>
              </div>
              <span className="shrink-0 text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300 font-semibold">
                {n.asset_platform_id}
              </span>
            </div>
            <div className="mt-3 text-xs text-[var(--text-muted)] font-mono break-all">
              {n.contract_address.slice(0, 10)}…
              {n.contract_address.slice(-6)}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
