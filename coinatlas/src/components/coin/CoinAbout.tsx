import Link from "next/link";
import type { CoinDetail } from "@/lib/api";

type Props = {
  coin: CoinDetail;
};

export default function CoinAbout({ coin }: Props) {
  const raw = coin.description?.en ?? "";
  const cleaned = raw
    .replace(/<a[^>]*>/gi, "")
    .replace(/<\/a>/gi, "")
    .replace(/<[^>]+>/g, "")
    .trim();
  const paragraphs = cleaned
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const linkChips: { label: string; href: string }[] = [];
  if (coin.links?.homepage?.[0])
    linkChips.push({ label: "Website", href: coin.links.homepage[0] });
  if (coin.links?.twitter_screen_name)
    linkChips.push({
      label: "Twitter",
      href: `https://twitter.com/${coin.links.twitter_screen_name}`,
    });
  if (coin.links?.subreddit_url)
    linkChips.push({ label: "Reddit", href: coin.links.subreddit_url });
  if (coin.links?.official_forum_url?.[0])
    linkChips.push({ label: "Forum", href: coin.links.official_forum_url[0] });
  if (coin.links?.repos_url?.github?.[0])
    linkChips.push({ label: "GitHub", href: coin.links.repos_url.github[0] });
  if (coin.links?.blockchain_site?.[0])
    linkChips.push({
      label: "Explorer",
      href: coin.links.blockchain_site[0],
    });

  return (
    <div>
      <h2 className="text-lg font-bold">About {coin.name}</h2>
      {coin.categories?.length ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {coin.categories.filter(Boolean).map((c) => (
            <Link
              key={c}
              href={`/category/${c.toLowerCase().replace(/[\s]+/g, "-")}`}
              className="text-[11px] font-semibold uppercase tracking-wide px-2 py-1 rounded-full border border-[var(--border)] bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-brand-400"
            >
              {c}
            </Link>
          ))}
        </div>
      ) : null}

      {paragraphs.length > 0 ? (
        <div className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--text-muted)]">
          {paragraphs.slice(0, 6).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      ) : (
        <p className="mt-4 text-sm text-[var(--text-muted)]">
          No project description has been provided yet for {coin.name}.
        </p>
      )}

      {linkChips.length > 0 && (
        <div className="mt-6">
          <div className="text-xs uppercase tracking-wide text-[var(--text-muted)] font-semibold mb-2">
            Links
          </div>
          <div className="flex flex-wrap gap-2">
            {linkChips.map((l) => (
              <a
                key={l.label + l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[var(--border)] hover:bg-[var(--bg-muted)] text-xs font-semibold"
              >
                {l.label}
                <span aria-hidden>↗</span>
              </a>
            ))}
          </div>
        </div>
      )}

      <p className="mt-6 text-[11px] text-[var(--text-muted)]">
        Project information sourced from the public CoinGecko API.
      </p>
    </div>
  );
}
