import Link from "next/link";

export const metadata = {
  title: "Coin Atlas Premium",
};

const perks = [
  {
    title: "Unlimited watchlists",
    desc: "Build as many themed watchlists as you want, with custom sort orders and notes.",
  },
  {
    title: "Real-time price alerts",
    desc: "Get notified by email, push, or webhook the moment a coin crosses a threshold.",
  },
  {
    title: "Portfolio tracking",
    desc: "Connect multiple wallets and exchanges to see your full position in one place.",
  },
  {
    title: "Ad-free experience",
    desc: "Faster pages, no sponsored placements, no autoplaying media.",
  },
  {
    title: "Advanced charting",
    desc: "Drawing tools, custom indicators, longer history, and multi-pane charts.",
  },
  {
    title: "API access",
    desc: "Higher rate limits and personal API keys to power your own apps and bots.",
  },
];

export default function ProPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="rounded-3xl border border-brand-300 bg-gradient-to-br from-brand-50 via-[var(--bg)] to-[var(--bg)] dark:from-brand-900/30 dark:via-[var(--bg)] dark:to-[var(--bg)] p-6 sm:p-10 shadow-card">
        <div className="flex items-center gap-2 text-brand-600 dark:text-brand-300 text-sm font-bold uppercase tracking-wide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 9l4-6h10l4 6-9 12L3 9zm5.4-4l-2 3h11.2l-2-3H8.4z" />
          </svg>
          Coin Atlas Premium
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3">
          Tools for serious crypto traders.
        </h1>
        <p className="text-[var(--text-muted)] mt-3 max-w-xl">
          Premium gives you unlimited watchlists, real-time alerts, portfolio
          tracking, and an ad-free experience across the entire site.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/signup"
            className="inline-flex items-center px-5 py-2.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold transition-colors"
          >
            Start 14-day free trial
          </Link>
          <Link
            href="/api"
            className="inline-flex items-center px-5 py-2.5 rounded-lg border border-[var(--border)] hover:bg-[var(--bg-muted)] text-sm font-semibold"
          >
            See API plans
          </Link>
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {perks.map((p) => (
          <li
            key={p.title}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4"
          >
            <div className="font-semibold">{p.title}</div>
            <div className="text-sm text-[var(--text-muted)] mt-1">{p.desc}</div>
          </li>
        ))}
      </ul>

      <div className="mt-8 text-xs text-[var(--text-muted)] text-center">
        This is a demo project — Premium is illustrative and not actually
        billable.
      </div>
    </div>
  );
}
