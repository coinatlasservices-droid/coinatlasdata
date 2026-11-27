import Link from "next/link";

const categories = [
  { label: "Trending", slug: "" },
  { label: "New", slug: "new" },
  { label: "Crypto", slug: "crypto" },
  { label: "Politics", slug: "politics" },
  { label: "Sports", slug: "sports" },
  { label: "Finance", slug: "finance" },
  { label: "Tech", slug: "tech" },
];

export const metadata = {
  title: "Prediction Markets · Coin Atlas",
};

export default function PredictionMarketsPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-300">
        Prediction Markets
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
        Trade outcomes, not opinions
      </h1>
      <p className="text-[var(--text-muted)] mt-3 max-w-2xl">
        Browse live prediction markets across politics, crypto, sports,
        finance, and tech — aggregated from leading on-chain venues.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <Link
            key={c.label}
            href={c.slug ? `/prediction-markets/${c.slug}` : "/prediction-markets"}
            className="px-3 py-1.5 rounded-full border border-[var(--border)] text-sm font-semibold hover:bg-[var(--bg-subtle)]"
          >
            {c.label}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          "Will BTC close above $120k this month?",
          "Fed cuts rates by 50bps in next meeting?",
          "ETH/BTC > 0.06 by end of quarter?",
          "Top performing memecoin in Q4?",
          "S&P 500 hits new ATH this year?",
          "Next major chain to ship parallel EVM?",
        ].map((q) => (
          <article
            key={q}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 shadow-card"
          >
            <div className="text-xs text-[var(--text-muted)] font-semibold">
              Crypto · 24h volume $1.2M
            </div>
            <div className="mt-2 font-semibold leading-snug">{q}</div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button className="rounded-lg bg-positive/15 text-positive px-3 py-2 font-bold text-sm">
                Yes 62¢
              </button>
              <button className="rounded-lg bg-negative/15 text-negative px-3 py-2 font-bold text-sm">
                No 38¢
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
