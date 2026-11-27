import Link from "next/link";

export const metadata = {
  title: "API Dashboard | Coin Atlas",
};

const plans = [
  {
    name: "Free",
    price: "$0",
    blurb: "For hobby projects and learning.",
    features: [
      "10,000 requests / month",
      "Basic market endpoints",
      "Community support",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Pro",
    price: "$49",
    blurb: "For serious traders and small teams.",
    features: [
      "500,000 requests / month",
      "All market & coin endpoints",
      "Email support",
      "Webhooks & alerts",
    ],
    cta: "Upgrade to Pro",
    featured: true,
  },
  {
    name: "Business",
    price: "$249",
    blurb: "For products serving real users.",
    features: [
      "5M requests / month",
      "Priority routing & SLA",
      "Dedicated support",
      "Custom rate limits",
    ],
    cta: "Talk to sales",
    featured: false,
  },
];

const endpoints = [
  { method: "GET", path: "/v1/markets", desc: "Paginated list of coins by market cap" },
  { method: "GET", path: "/v1/coins/{id}", desc: "Full metadata, links, and current market data" },
  { method: "GET", path: "/v1/coins/{id}/chart", desc: "Historical price, volume, and market cap" },
  { method: "GET", path: "/v1/trending", desc: "Most-searched coins in the last 24 hours" },
  { method: "GET", path: "/v1/categories", desc: "All sectors with aggregated market data" },
  { method: "GET", path: "/v1/search", desc: "Type-ahead search across coins and NFTs" },
];

export default function ApiDashboardPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Coin Atlas
        </Link>{" "}
        <span className="mx-1">/</span> <span>API</span>
      </nav>

      <header className="mt-3 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          The Coin Atlas API
        </h1>
        <p className="text-[var(--text-muted)] mt-3">
          A simple, well-documented HTTP API for live cryptocurrency market
          data. JSON-only, fast, and predictable. Get an API key in seconds and
          start building.
        </p>
        <div className="mt-5 flex gap-2">
          <Link
            href="/signup"
            className="inline-flex items-center px-4 py-2.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold transition-colors"
          >
            Get an API key
          </Link>
          <a
            href="#endpoints"
            className="inline-flex items-center px-4 py-2.5 rounded-lg border border-[var(--border)] hover:bg-[var(--bg-muted)] text-sm font-semibold"
          >
            View endpoints
          </a>
        </div>
      </header>

      <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`rounded-2xl border p-5 ${
              p.featured
                ? "border-brand-500 bg-brand-50 dark:bg-brand-900/20 shadow-card"
                : "border-[var(--border)] bg-[var(--bg)]"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">{p.name}</h2>
              {p.featured && (
                <span className="text-[10px] uppercase tracking-wide font-bold px-2 py-0.5 rounded-full bg-brand-500 text-white">
                  Popular
                </span>
              )}
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-3xl font-bold tabular-nums">{p.price}</span>
              <span className="text-sm text-[var(--text-muted)]">/ month</span>
            </div>
            <p className="text-sm text-[var(--text-muted)] mt-1.5">{p.blurb}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-positive mt-1 shrink-0"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button
              className={`mt-5 w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                p.featured
                  ? "bg-brand-500 hover:bg-brand-600 text-white"
                  : "border border-[var(--border)] hover:bg-[var(--bg-muted)]"
              }`}
            >
              {p.cta}
            </button>
          </div>
        ))}
      </section>

      <section id="endpoints" className="mt-12">
        <h2 className="text-xl font-bold">Endpoints</h2>
        <div className="mt-4 rounded-xl border border-[var(--border)] overflow-hidden bg-[var(--bg)]">
          <table className="w-full text-sm">
            <thead className="text-[var(--text-muted)] text-xs">
              <tr>
                <th className="px-4 py-3 text-left font-medium w-24">Method</th>
                <th className="px-4 py-3 text-left font-medium">Path</th>
                <th className="px-4 py-3 text-left font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {endpoints.map((e) => (
                <tr
                  key={e.path}
                  className="border-t border-[var(--border)] hover:bg-[var(--bg-subtle)]"
                >
                  <td className="px-4 py-3">
                    <span className="text-[10px] uppercase tracking-wide font-bold px-2 py-0.5 rounded-md bg-positive/15 text-positive">
                      {e.method}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono">{e.path}</td>
                  <td className="px-4 py-3 text-[var(--text-muted)]">
                    {e.desc}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5">
        <h2 className="text-lg font-bold">Quick start</h2>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          A single GET request returns the top 100 coins by market cap.
        </p>
        <pre className="mt-3 rounded-lg bg-[var(--bg)] border border-[var(--border)] p-3 text-xs overflow-x-auto">
{`curl https://api.coinatlas.example/v1/markets?vs_currency=usd&per_page=100 \\
  -H "Authorization: Bearer YOUR_API_KEY"`}
        </pre>
        <p className="text-xs text-[var(--text-muted)] mt-2">
          This is a demo project. The endpoint host above is illustrative — the
          live app pulls live market data directly from CoinGecko&rsquo;s public API.
        </p>
      </section>
    </div>
  );
}
