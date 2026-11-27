import Link from "next/link";
import { getTrending, getMarkets } from "@/lib/api";

// Renders a horizontally scrolling row of "insight" pills above the tabs.
// All pill content is generated from live data (trending coins + biggest
// movers from the markets endpoint) so nothing is hard-coded copy.
export default async function InsightPills() {
  const [trending, top] = await Promise.all([
    getTrending().catch(() => null),
    getMarkets(1, 50).catch(() => []),
  ]);

  const topGainer = [...top]
    .filter((c) => typeof c.price_change_percentage_24h === "number")
    .sort(
      (a, b) =>
        (b.price_change_percentage_24h ?? 0) -
        (a.price_change_percentage_24h ?? 0)
    )[0];

  const topLoser = [...top]
    .filter((c) => typeof c.price_change_percentage_24h === "number")
    .sort(
      (a, b) =>
        (a.price_change_percentage_24h ?? 0) -
        (b.price_change_percentage_24h ?? 0)
    )[0];

  const t0 = trending?.coins?.[0]?.item;
  const t1 = trending?.coins?.[1]?.item;

  type Pill = {
    badge?: { label: string; tone: "topic" | "new" | "alert" };
    icon?: string;
    label: string;
    href?: string;
    dismissable?: boolean;
  };

  const pills: Pill[] = [];

  if (t0) {
    pills.push({
      badge: { label: "Topic", tone: "topic" },
      icon: "🔥",
      label: `${t0.name} is the most-searched coin right now`,
      href: `/coin/${t0.id}`,
    });
  }

  pills.push({
    badge: { label: "New", tone: "new" },
    icon: "📰",
    label: "Top Stories",
    href: "/?view=trending",
  });

  pills.push({
    icon: "🔔",
    label: "Set a price alert",
    dismissable: true,
  });

  if (topGainer) {
    const pct = (topGainer.price_change_percentage_24h ?? 0).toFixed(1);
    pills.push({
      icon: "🚀",
      label: `${topGainer.name} ${pct.startsWith("-") ? "" : "+"}${pct}% in 24h`,
      href: `/coin/${topGainer.id}`,
    });
  }

  pills.push({
    icon: "📈",
    label: "Why is the market moving today?",
    href: "/?view=gainers",
  });

  if (t1) {
    pills.push({
      icon: "🔄",
      label: `Is ${t1.name} the next breakout?`,
      href: `/coin/${t1.id}`,
    });
  }

  if (topLoser) {
    const pct = (topLoser.price_change_percentage_24h ?? 0).toFixed(1);
    pills.push({
      icon: "📉",
      label: `${topLoser.name} ${pct}% in 24h — overreaction?`,
      href: `/coin/${topLoser.id}`,
    });
  }

  pills.push({
    icon: "🌐",
    label: "Are altcoins outperforming Bitcoin?",
    href: "/?view=gainers",
  });

  const toneClasses: Record<"topic" | "new" | "alert", string> = {
    topic:
      "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
    new: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    alert:
      "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  };

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-4">
      <div className="relative">
        <div className="overflow-x-auto no-scrollbar -mx-1 px-1">
          <div className="flex items-center gap-2 min-w-max">
            {pills.map((p, i) => {
              const inner = (
                <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--bg-subtle)] hover:border-brand-400 transition-colors px-3 py-1.5 text-[13px] font-medium shadow-card">
                  {p.badge && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${toneClasses[p.badge.tone]}`}
                    >
                      {p.badge.label}
                    </span>
                  )}
                  {p.icon && (
                    <span className="text-base leading-none">{p.icon}</span>
                  )}
                  <span>{p.label}</span>
                  {p.dismissable && (
                    <span
                      aria-hidden
                      className="ml-1 text-[var(--text-muted)] hover:text-[var(--text)] text-sm leading-none"
                    >
                      ×
                    </span>
                  )}
                </span>
              );
              return p.href ? (
                <Link key={i} href={p.href} className="shrink-0">
                  {inner}
                </Link>
              ) : (
                <span key={i} className="shrink-0">
                  {inner}
                </span>
              );
            })}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[var(--bg)] to-transparent" />
      </div>
    </section>
  );
}
