import Link from "next/link";

export const metadata = { title: "About | Coin Atlas" };

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Coin Atlas
        </Link>
        <span className="mx-1">/</span>
        <span>About</span>
      </nav>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3">
        About Coin Atlas
      </h1>
      <p className="text-[var(--text-muted)] mt-3 leading-relaxed">
        Coin Atlas is a modern dashboard for cryptocurrency markets. We bring
        together live prices, charts, sector breakdowns, and on-chain data so
        traders, builders, and curious newcomers can quickly understand what is
        moving and why.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { stat: "10,000+", label: "Assets tracked" },
          { stat: "900+", label: "Exchanges indexed" },
          { stat: "Real-time", label: "Data refresh" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5 text-center"
          >
            <div className="text-2xl font-bold tabular-nums">{s.stat}</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-bold">What we believe</h2>
      <p className="text-[var(--text-muted)] mt-2 leading-relaxed">
        Markets work best when participants have access to clear, comparable,
        and honest information. We design every screen around that idea —
        prefer signal over decoration, expose the math behind the numbers, and
        attribute data sources clearly.
      </p>

      <h2 className="mt-8 text-xl font-bold">Where the data comes from</h2>
      <p className="text-[var(--text-muted)] mt-2 leading-relaxed">
        This demo build sources its market data from the public CoinGecko API.
        In production we plan to add direct exchange connectivity and an
        on-chain indexer for richer, lower-latency data.
      </p>

      <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5 text-sm text-[var(--text-muted)]">
        Coin Atlas is a personal demonstration project. Nothing on this site is
        financial advice.
      </div>
    </div>
  );
}
