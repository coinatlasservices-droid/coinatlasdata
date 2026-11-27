import Link from "next/link";

export const metadata = { title: "FAQ | Coin Atlas" };

const faqs = [
  {
    q: "What is Coin Atlas?",
    a: "A modern dashboard for cryptocurrency markets. We aggregate prices, market caps, volume, on-chain activity, and sector breakdowns so you can quickly see what is moving and why.",
  },
  {
    q: "Where does your data come from?",
    a: "This demo build pulls live market data from the public CoinGecko API. In a production environment we would also connect directly to exchanges and on-chain indexers.",
  },
  {
    q: "Is Coin Atlas free to use?",
    a: "Browsing prices, charts, and rankings is free. Premium features like unlimited watchlists, price alerts, and portfolio sync require a Coin Atlas Premium subscription.",
  },
  {
    q: "Do I need to sign up to see prices?",
    a: "No. All public market data is visible without an account. An account lets you save your watchlist across devices and enable price alerts.",
  },
  {
    q: "How often do prices update?",
    a: "The home page and market tables revalidate every 60 seconds. Coin detail pages and category breakdowns refresh every 2–10 minutes depending on the endpoint.",
  },
  {
    q: "Why are some smaller coins missing?",
    a: "Coins must be indexed by our data provider before they appear here. Newly launched tokens can take a few hours to days to be picked up.",
  },
  {
    q: "Can I list my project on Coin Atlas?",
    a: "Yes — use the Get Listed form linked in the footer. We review every submission for liquidity, contract integrity, and audit status.",
  },
  {
    q: "Is anything on Coin Atlas financial advice?",
    a: "No. Coin Atlas displays third-party market data for informational purposes only. Always do your own research before making investment decisions.",
  },
];

export default function FaqPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Coin Atlas
        </Link>
        <span className="mx-1">/</span>
        <span>FAQ</span>
      </nav>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3">
        Frequently Asked Questions
      </h1>
      <p className="text-[var(--text-muted)] mt-3">
        Quick answers to the questions we hear most often.
      </p>
      <div className="mt-8 divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--bg)] overflow-hidden">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="cursor-pointer list-none flex items-start justify-between gap-4 px-5 py-4 hover:bg-[var(--bg-subtle)] transition-colors">
              <span className="font-semibold">{f.q}</span>
              <span className="text-[var(--text-muted)] group-open:rotate-180 transition-transform shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </summary>
            <div className="px-5 pb-5 text-sm text-[var(--text-muted)] leading-relaxed">
              {f.a}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
