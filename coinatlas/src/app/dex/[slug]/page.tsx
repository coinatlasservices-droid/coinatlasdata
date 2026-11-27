import { notFound } from "next/navigation";
import PlaceholderPage from "@/components/PlaceholderPage";

const slugMap: Record<string, { title: string; description: string }> = {
  signals: {
    title: "DexScan Signals",
    description:
      "Real-time on-chain signals — large buys, smart-money entries, fresh pools, and whale rotation.",
  },
  trending: {
    title: "Trending on DexScan",
    description:
      "Top on-chain tokens by 1h, 4h and 24h activity across every supported DEX.",
  },
  new: {
    title: "Newly Listed",
    description:
      "Tokens that just launched on-chain in the last 24 hours, ordered by liquidity.",
  },
  gainers: {
    title: "DEX Gainers",
    description: "Best performing on-chain tokens over rolling timeframes.",
  },
  "meme-explorer": {
    title: "Meme Explorer",
    description:
      "Filter the memecoin universe by chain, age, liquidity, holders, and momentum.",
  },
  "top-traders": {
    title: "Top Traders",
    description:
      "Leaderboard of the most profitable on-chain traders in the last 7 / 30 days.",
  },
};

export function generateStaticParams() {
  return Object.keys(slugMap).map((slug) => ({ slug }));
}

export default function DexSlug({ params }: { params: { slug: string } }) {
  const entry = slugMap[params.slug];
  if (!entry) notFound();
  return (
    <PlaceholderPage
      kicker="DexScan"
      title={entry.title}
      description={entry.description}
    />
  );
}
