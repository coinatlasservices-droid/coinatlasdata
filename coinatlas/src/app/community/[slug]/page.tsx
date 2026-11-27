import { notFound } from "next/navigation";
import PlaceholderPage from "@/components/PlaceholderPage";

const slugMap: Record<string, { title: string; description: string }> = {
  feeds: {
    title: "Community Feeds",
    description:
      "Live updates from analysts, traders, and projects you follow.",
  },
  topics: {
    title: "Topics",
    description:
      "Discover the conversations driving every corner of crypto, by tag.",
  },
  lives: {
    title: "Lives",
    description:
      "Live audio rooms and streams hosted by Atlas creators and partners.",
  },
  articles: {
    title: "Articles",
    description:
      "Long-form research, analysis, and explainers from the Atlas community.",
  },
  sentiment: {
    title: "Community Sentiment",
    description:
      "Aggregated bullish vs bearish signals from the Atlas community.",
  },
};

export function generateStaticParams() {
  return Object.keys(slugMap).map((slug) => ({ slug }));
}

export default function CommunitySlug({
  params,
}: {
  params: { slug: string };
}) {
  const entry = slugMap[params.slug];
  if (!entry) notFound();
  return (
    <PlaceholderPage
      kicker="Community"
      title={entry.title}
      description={entry.description}
    />
  );
}
