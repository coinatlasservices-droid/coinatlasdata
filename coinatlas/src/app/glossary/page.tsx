import Link from "next/link";

export const metadata = { title: "Glossary | Coin Atlas" };

const terms = [
  { term: "Market Cap", def: "The total dollar value of a coin's circulating supply (price × circulating supply)." },
  { term: "FDV", def: "Fully Diluted Valuation — the market cap if every token that will ever exist were already in circulation." },
  { term: "Circulating Supply", def: "Number of coins that are publicly available and traded in the market." },
  { term: "Max Supply", def: "The maximum number of coins that will ever exist for a given asset, if such a cap is defined." },
  { term: "Volume (24h)", def: "Total trading volume across all tracked exchanges in the last 24 hours." },
  { term: "Dominance", def: "A coin's market cap expressed as a percentage of the total crypto market cap." },
  { term: "ATH / ATL", def: "All-Time High and All-Time Low price the asset has ever traded at." },
  { term: "Sparkline", def: "A small inline chart that shows recent price movement at a glance." },
  { term: "Liquidity", def: "How easily an asset can be bought or sold without moving its price significantly." },
  { term: "Slippage", def: "The difference between the expected price of a trade and the price at which the trade actually executes." },
];

export default function GlossaryPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Coin Atlas
        </Link>
        <span className="mx-1">/</span>
        <span>Glossary</span>
      </nav>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3">
        Glossary
      </h1>
      <p className="text-[var(--text-muted)] mt-3">
        Short, plain-English definitions for the most common terms you&rsquo;ll
        see on Coin Atlas.
      </p>
      <dl className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--bg)] overflow-hidden">
        {terms.map((t, i) => (
          <div
            key={t.term}
            className={`px-5 py-4 ${
              i > 0 ? "border-t border-[var(--border)]" : ""
            }`}
          >
            <dt className="font-semibold">{t.term}</dt>
            <dd className="text-sm text-[var(--text-muted)] mt-1 leading-relaxed">
              {t.def}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
