// Curated list of crypto market categories shown in the "More" menu.
// Each entry maps a user-facing label to a route. Generic categories route
// to /category/[slug] and use CoinGecko's `coins/markets?category=` filter.
// A few special items have their own dedicated pages.

export type CategoryEntry = {
  label: string;
  href: string;
  icon?: "fire" | "recycle" | null;
  hot?: boolean;
};

export type CategorySection = {
  heading?: string;
  items: CategoryEntry[];
};

export const moreMenuSections: CategorySection[] = [
  {
    items: [
      { label: "Gainers", href: "/?view=gainers" },
      { label: "Losers", href: "/?view=losers" },
      { label: "Recently Added", href: "/?view=new" },
    ],
  },
  {
    heading: "Trending Sectors",
    items: [
      { label: "Real-World Assets", href: "/category/real-world-assets-rwa" },
      { label: "Restaking", href: "/category/restaking", icon: "recycle" },
      { label: "Binance Alpha", href: "/category/binance-launchpool", hot: true },
      { label: "Memes", href: "/category/meme-token", hot: true },
      { label: "Solana Ecosystem", href: "/category/solana-ecosystem", hot: true },
      { label: "BNB Chain Ecosystem", href: "/category/binance-smart-chain", hot: true },
      { label: "X Layer Ecosystem", href: "/category/x-layer-ecosystem", hot: true },
      { label: "AI", href: "/category/artificial-intelligence", hot: true },
      { label: "RWA Protocols", href: "/category/real-world-assets-rwa", hot: true },
      { label: "Gaming", href: "/category/gaming", hot: true },
      { label: "DePIN", href: "/category/depin", hot: true },
    ],
  },
  {
    heading: "Explore",
    items: [
      { label: "All Categories", href: "/categories" },
      { label: "Token Unlocks", href: "/token-unlocks" },
      { label: "NFTs", href: "/nfts" },
      { label: "Yield", href: "/yield" },
    ],
  },
];

// Resolve a slug back to a label & vice versa (used by detail page).
export function findCategoryLabel(slug: string): string {
  for (const section of moreMenuSections) {
    for (const item of section.items) {
      if (item.href === `/category/${slug}`) return item.label;
    }
  }
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());
}
