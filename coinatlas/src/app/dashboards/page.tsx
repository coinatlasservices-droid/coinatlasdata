import Link from "next/link";

const groups = [
  {
    heading: "Markets",
    items: [
      { label: "Market Overview", slug: "market-overview" },
      { label: "Spot Market", slug: "spot" },
      { label: "No. of Cryptocurrencies", slug: "coins-count" },
      { label: "Bitcoin Treasuries", slug: "bitcoin-treasuries" },
      { label: "BNB Treasuries", slug: "bnb-treasuries" },
      { label: "Exchange Inflows/Outflows", slug: "exchange-flows" },
    ],
  },
  {
    heading: "Indicators",
    items: [
      { label: "Fear and Greed Index", slug: "fear-greed" },
      { label: "Altcoin Season Index", slug: "altcoin-season" },
      { label: "Market Cycle Indicators", slug: "market-cycles" },
      { label: "Bitcoin Dominance", slug: "btc-dominance" },
      { label: "Atlas 20 Index", slug: "atlas-20" },
      { label: "Atlas 100 Index", slug: "atlas-100" },
    ],
  },
  {
    heading: "ETF Flows",
    items: [
      { label: "Crypto ETFs", slug: "etfs" },
      { label: "Ethereum ETFs", slug: "eth-etfs" },
    ],
  },
  {
    heading: "Derivatives",
    items: [
      { label: "Overview", slug: "derivatives" },
      { label: "Liquidations", slug: "liquidations" },
      { label: "Funding Rates", slug: "funding-rates" },
    ],
  },
];

export const metadata = {
  title: "Dashboards · Coin Atlas",
  description:
    "Coin Atlas dashboards: markets, indicators, ETF flows, and derivatives in one place.",
};

export default function DashboardsPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-300">
        Dashboards
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
        Market dashboards
      </h1>
      <p className="text-[var(--text-muted)] mt-3 max-w-2xl">
        High-signal charts and indicators for the crypto market — open any tile
        to dive deeper.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
                    href={`/dashboards/${i.slug}`}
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
