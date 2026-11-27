import { notFound } from "next/navigation";
import PlaceholderPage from "@/components/PlaceholderPage";

const slugMap: Record<string, { title: string; description: string }> = {
  new: {
    title: "New Prediction Markets",
    description: "Freshly listed outcome markets across every category.",
  },
  crypto: {
    title: "Crypto Prediction Markets",
    description: "Bet on price targets, protocol milestones, and listings.",
  },
  politics: {
    title: "Politics Prediction Markets",
    description: "Live odds for elections, policy decisions, and global events.",
  },
  sports: {
    title: "Sports Prediction Markets",
    description: "Match outcomes, season winners, and live in-game markets.",
  },
  finance: {
    title: "Finance Prediction Markets",
    description: "Rate decisions, equity targets, and macro outcomes.",
  },
  tech: {
    title: "Tech Prediction Markets",
    description: "Product launches, AI benchmarks, and tech-sector outcomes.",
  },
};

export function generateStaticParams() {
  return Object.keys(slugMap).map((slug) => ({ slug }));
}

export default function PredictionSlug({
  params,
}: {
  params: { slug: string };
}) {
  const entry = slugMap[params.slug];
  if (!entry) notFound();
  return (
    <PlaceholderPage
      kicker="Prediction Markets"
      title={entry.title}
      description={entry.description}
    />
  );
}
