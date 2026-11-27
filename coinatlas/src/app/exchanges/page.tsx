import Link from "next/link";

const groups = [
  {
    heading: "Centralized Exchanges",
    items: [
      { label: "Spot", slug: "cex-spot" },
      { label: "Derivatives", slug: "cex-derivatives" },
    ],
  },
  {
    heading: "Decentralized Exchanges",
    items: [
      { label: "Spot", slug: "dex-spot" },
      { label: "Derivatives", slug: "dex-derivatives" },
    ],
  },
];

export const metadata = {
  title: "Exchanges · Coin Atlas",
};

export default function ExchangesPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-300">
        Exchanges
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
        Crypto exchange rankings
      </h1>
      <p className="text-[var(--text-muted)] mt-3 max-w-2xl">
        Trust-scored exchange data across spot and derivatives venues, both
        centralized and on-chain.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
        {groups.map((g) => (
          <div
            key={g.heading}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 shadow-card"
          >
            <div className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-3">
              {g.heading}
            </div>
            <ul className="space-y-1.5">
              {g.items.map((i) => (
                <li key={i.slug}>
                  <Link
                    href={`/exchanges/${i.slug}`}
                    className="block px-2 py-1.5 rounded-md text-sm font-semibold hover:bg-[var(--bg-subtle)]"
                  >
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
