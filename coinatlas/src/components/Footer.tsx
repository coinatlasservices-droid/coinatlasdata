import Image from "next/image";
import Link from "next/link";

type Col = {
  heading: string;
  links: {
    label: string;
    href: string;
    badge?: { label: string; tone: "hiring" | "new" };
    external?: boolean;
  }[];
};

const columns: Col[] = [
  {
    heading: "Products",
    links: [
      { label: "Academy", href: "/academy" },
      { label: "Advertise", href: "/advertise" },
      { label: "Atlas Labs", href: "/labs", badge: { label: "New", tone: "new" } },
      { label: "Atlas Premium", href: "/pro" },
      { label: "Top Stories", href: "/?view=trending" },
      { label: "Product Updates", href: "/updates" },
      { label: "Bitcoin ETFs", href: "/etfs" },
      { label: "Crypto API", href: "/api" },
      { label: "DexScan", href: "/dex" },
      { label: "Real-World Assets", href: "/category/real-world-assets-rwa" },
      { label: "Global Charts", href: "/charts" },
      { label: "NFTs", href: "/nfts" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Watchlist", href: "/?view=watchlist" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Terms of use", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie preferences", href: "/cookies" },
      { label: "Cookie policy", href: "/cookie-policy" },
      { label: "Community Rules", href: "/community-rules" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Methodology", href: "/methodology" },
      {
        label: "Careers",
        href: "/careers",
        badge: { label: "We're hiring!", tone: "hiring" },
      },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Get Listed", href: "/get-listed" },
      { label: "Request Form", href: "/request" },
      { label: "Contact Support", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Glossary", href: "/glossary" },
    ],
  },
  {
    heading: "Socials",
    links: [
      { label: "X (Twitter)", href: "https://twitter.com", external: true },
      { label: "Community", href: "/community" },
      { label: "Telegram", href: "https://t.me", external: true },
      { label: "Instagram", href: "https://instagram.com", external: true },
      { label: "Facebook", href: "https://facebook.com", external: true },
      { label: "Reddit", href: "https://reddit.com", external: true },
      { label: "LinkedIn", href: "https://linkedin.com", external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-subtle)] mt-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-sm">
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <Image
            src="/logo.png"
            alt="Coin Atlas"
            width={380}
            height={152}
            className="h-32 w-auto object-contain"
            style={{ filter: "contrast(1.15) saturate(1.18)" }}
          />
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--bg-muted)] text-xs font-medium hover:bg-[var(--border)] transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20" />
              </svg>
              English
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--bg-muted)] text-xs font-medium hover:bg-[var(--border)] transition-colors"
            >
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-positive text-white text-[9px] font-bold">
                $
              </span>
              USD
            </button>
          </div>
          <p className="mt-5 text-xs text-[var(--text-muted)] leading-relaxed max-w-xs">
            Live cryptocurrency prices, market capitalization, and trading
            volume for thousands of assets. Powered by the public CoinGecko API.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.heading}>
            <div className="font-semibold text-[var(--text)] mb-3">
              {col.heading}
            </div>
            <ul className="space-y-2.5">
              {col.links.map((l) => {
                const inner = (
                  <span className="inline-flex items-center gap-1.5">
                    {l.label}
                    {l.badge && (
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${
                          l.badge.tone === "hiring"
                            ? "bg-brand-500 text-white"
                            : "bg-positive/15 text-positive"
                        }`}
                      >
                        {l.badge.label}
                      </span>
                    )}
                  </span>
                );
                return (
                  <li key={l.label}>
                    {l.external ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                      >
                        {inner}
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                      >
                        {inner}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-[var(--border)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <span>
            © {new Date().getFullYear()} Coin Atlas. All rights reserved.
          </span>
          <div className="flex items-center gap-2">
            <a
              href="#"
              aria-label="Download on the App Store"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-black text-white hover:bg-zinc-800 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M16.365 1.43c0 1.14-.41 2.23-1.232 3.123-.998 1.083-2.628 1.925-3.957 1.823a4.07 4.07 0 0 1 1.219-3.155C13.487 2.183 15.116 1.397 16.365 1.43zM21 17.06c-.59 1.35-.87 1.953-1.625 3.144-1.054 1.667-2.546 3.748-4.388 3.766-1.638.018-2.06-1.06-4.28-1.04-2.222.012-2.684 1.06-4.323 1.04-1.843-.018-3.252-1.903-4.305-3.57C-.86 16.6-1.165 9.96 2.84 7.42c1.428-.91 3.16-1.4 4.788-1.4 1.658 0 2.703.91 4.077.91 1.336 0 2.146-.91 4.066-.91 1.45 0 2.987.788 4.082 2.143-3.587 1.964-3.005 7.083 1.147 8.896z" />
              </svg>
              <span className="flex flex-col leading-tight">
                <span className="text-[9px] uppercase tracking-wide">
                  Download on the
                </span>
                <span className="text-sm font-semibold">App Store</span>
              </span>
            </a>
            <a
              href="#"
              aria-label="Get it on Google Play"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-black text-white hover:bg-zinc-800 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                <path fill="#34a853" d="M3 20.5V3.5l9 8.5z" />
                <path fill="#fbbc04" d="M14.5 12L21 8.5 12 3.5z" />
                <path fill="#ea4335" d="M14.5 12L21 15.5 12 20.5z" />
                <path fill="#4285f4" d="M3 20.5l11.5-8.5L3 3.5z" />
              </svg>
              <span className="flex flex-col leading-tight">
                <span className="text-[9px] uppercase tracking-wide">
                  Get it on
                </span>
                <span className="text-sm font-semibold">Google Play</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
