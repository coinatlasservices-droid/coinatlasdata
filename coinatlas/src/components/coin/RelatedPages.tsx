import Link from "next/link";
import type { CoinDetail } from "@/lib/api";

type Props = {
  coin: CoinDetail;
};

export default function RelatedPages({ coin }: Props) {
  const sym = coin.symbol.toUpperCase();
  const whitepaperUrl = (() => {
    const all = [
      ...(coin.links?.blockchain_site ?? []),
      ...(coin.links?.official_forum_url ?? []),
      ...(coin.links?.homepage ?? []),
    ];
    return all.find((u) =>
      /(whitepaper|whitepaper\.pdf|litepaper|yellowpaper)/i.test(u)
    );
  })();

  const items: { label: string; href: string; description?: string }[] = [
    {
      label: `Related Pages`,
      href: "/categories",
      description: "Browse every category and sector indexed by Coin Atlas.",
    },
    {
      label: `${coin.name} Energy & Sustainability`,
      href: "/methodology",
      description: `Notes on energy use, consensus model, and sustainability of ${coin.name}.`,
    },
    {
      label: "Crypto Wallets",
      href: "/glossary",
      description:
        "How custody works, hot vs. cold wallets, and best practices for storing crypto.",
    },
    {
      label: `Related Articles`,
      href: "/community",
      description: `Latest community discussion threads related to ${sym}.`,
    },
    {
      label: `Whitepaper`,
      href: whitepaperUrl ?? coin.links?.homepage?.[0] ?? "#",
      description: whitepaperUrl
        ? `Original ${coin.name} whitepaper.`
        : `Project website for ${coin.name}.`,
    },
  ];

  return (
    <section className="mt-10 space-y-2">
      {items.map((it) => {
        const external = /^https?:/i.test(it.href);
        const inner = (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-muted)] px-4 sm:px-5 py-3.5 sm:py-4 transition-colors">
            <div className="min-w-0">
              <div className="font-semibold">{it.label}</div>
              {it.description && (
                <div className="text-xs text-[var(--text-muted)] mt-0.5 line-clamp-1">
                  {it.description}
                </div>
              )}
            </div>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[var(--text-muted)] shrink-0"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        );
        return external ? (
          <a
            key={it.label}
            href={it.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            {inner}
          </a>
        ) : (
          <Link key={it.label} href={it.href} className="block">
            {inner}
          </Link>
        );
      })}
    </section>
  );
}
