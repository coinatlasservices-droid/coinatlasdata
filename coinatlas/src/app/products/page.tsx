import Link from "next/link";

const products = [
  {
    title: "Atlas Pro",
    desc: "Advanced screens, on-chain alerts, and unlimited watchlists.",
    href: "/pro",
  },
  {
    title: "Atlas API",
    desc: "Production-grade market data with 99.9% uptime SLAs.",
    href: "/api",
  },
  {
    title: "DexScan",
    desc: "On-chain price feeds, signals, and meme discovery across every chain.",
    href: "/dex",
  },
  {
    title: "Portfolio",
    desc: "Track your wallet & exchange balances with daily P/L.",
    href: "/portfolio",
  },
  {
    title: "Watchlist",
    desc: "Save your high-conviction assets and follow them across devices.",
    href: "/?view=watchlist",
  },
  {
    title: "Atlas Academy",
    desc: "Learn crypto from first principles to advanced trading.",
    href: "/academy",
  },
];

export const metadata = { title: "Products · Coin Atlas" };

export default function ProductsPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-300">
        Products
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
        Built for the next generation of crypto users
      </h1>
      <p className="text-[var(--text-muted)] mt-3 max-w-2xl">
        Everything in the Coin Atlas suite — pick the surface that fits your
        workflow.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((p) => (
          <Link
            key={p.title}
            href={p.href}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 shadow-card hover:border-brand-300 transition-colors"
          >
            <div className="font-bold text-lg">{p.title}</div>
            <p className="text-sm text-[var(--text-muted)] mt-2">{p.desc}</p>
            <div className="mt-4 inline-flex items-center text-brand-500 text-sm font-semibold">
              Explore →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
