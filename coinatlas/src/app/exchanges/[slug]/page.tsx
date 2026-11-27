import { notFound } from "next/navigation";
import PlaceholderPage from "@/components/PlaceholderPage";

const slugMap: Record<string, { title: string; description: string }> = {
  "cex-spot": {
    title: "Centralized Exchanges — Spot",
    description:
      "Ranked CEX spot venues by adjusted volume, liquidity, and Trust Score.",
  },
  "cex-derivatives": {
    title: "Centralized Exchanges — Derivatives",
    description:
      "CEX derivatives leaderboard: open interest, volumes, and product depth.",
  },
  "dex-spot": {
    title: "Decentralized Exchanges — Spot",
    description:
      "DEX spot rankings across EVM and non-EVM chains, sorted by 24h volume.",
  },
  "dex-derivatives": {
    title: "Decentralized Exchanges — Derivatives",
    description:
      "On-chain perpetuals and futures venues with open interest & funding.",
  },
};

export function generateStaticParams() {
  return Object.keys(slugMap).map((slug) => ({ slug }));
}

export default function ExchangeSlug({ params }: { params: { slug: string } }) {
  const entry = slugMap[params.slug];
  if (!entry) notFound();
  return (
    <PlaceholderPage
      kicker="Exchanges"
      title={entry.title}
      description={entry.description}
    />
  );
}
