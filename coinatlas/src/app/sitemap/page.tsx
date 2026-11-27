import Link from "next/link";

export const metadata = { title: "Sitemap | Coin Atlas" };

const sections = [
  {
    title: "Markets",
    links: [
      { label: "All cryptocurrencies", href: "/" },
      { label: "Trending", href: "/?view=trending" },
      { label: "Gainers", href: "/?view=gainers" },
      { label: "Losers", href: "/?view=losers" },
      { label: "Recently added", href: "/?view=new" },
      { label: "Watchlist", href: "/?view=watchlist" },
      { label: "Categories", href: "/categories" },
      { label: "NFTs", href: "/nfts" },
      { label: "Token unlocks", href: "/token-unlocks" },
      { label: "Yield", href: "/yield" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Atlas Premium", href: "/pro" },
      { label: "API", href: "/api" },
      { label: "Atlas Labs", href: "/labs" },
      { label: "Academy", href: "/academy" },
      { label: "Global Charts", href: "/charts" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "DexScan", href: "/dex" },
      { label: "Bitcoin ETFs", href: "/etfs" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Terms of use", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie Policy", href: "/cookie-policy" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Methodology", href: "/methodology" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Get Listed", href: "/get-listed" },
      { label: "Contact", href: "/contact" },
      { label: "Glossary", href: "/glossary" },
      { label: "Community Rules", href: "/community-rules" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Coin Atlas
        </Link>
        <span className="mx-1">/</span>
        <span>Sitemap</span>
      </nav>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3">
        Sitemap
      </h1>
      <p className="text-[var(--text-muted)] mt-3">
        Every public page on Coin Atlas, grouped by section.
      </p>
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
        {sections.map((s) => (
          <div key={s.title}>
            <div className="font-semibold mb-3">{s.title}</div>
            <ul className="space-y-2">
              {s.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--text)]"
                  >
                    {l.label}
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
