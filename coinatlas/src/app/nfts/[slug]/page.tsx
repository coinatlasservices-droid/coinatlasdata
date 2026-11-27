import { notFound } from "next/navigation";
import PlaceholderPage from "@/components/PlaceholderPage";

const slugMap: Record<string, { title: string; description: string }> = {
  upcoming: {
    title: "Upcoming NFT Sales",
    description: "Mint calendars, public sales, and allowlist windows.",
  },
};

export function generateStaticParams() {
  return Object.keys(slugMap).map((slug) => ({ slug }));
}

export default function NftsSlug({ params }: { params: { slug: string } }) {
  const entry = slugMap[params.slug];
  if (!entry) notFound();
  return (
    <PlaceholderPage
      kicker="NFT"
      title={entry.title}
      description={entry.description}
    />
  );
}
