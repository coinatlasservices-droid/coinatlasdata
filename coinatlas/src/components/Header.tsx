import Image from "next/image";
import Link from "next/link";
import ProfileMenu from "./ProfileMenu";
import SearchBar from "./SearchBar";
import NavMegaMenu from "./nav/NavMegaMenu";
import { menuConfigs } from "./nav/menuConfig";

export default function Header() {
  return (
    <>
      <div className="bg-brand-700 text-white text-xs">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-center gap-3 relative">
          <span className="hidden sm:inline">
            Coin Atlas Launch: Secure rewards and track 10,000+ assets
          </span>
          <span className="sm:hidden">Live crypto markets</span>
          <Link
            href="/"
            className="font-semibold underline-offset-2 hover:underline"
          >
            Join Now
          </Link>
          <button
            type="button"
            aria-label="Dismiss announcement"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
          >
            ×
          </button>
        </div>
      </div>
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[var(--bg)]/90 border-b border-[var(--border)]">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-4 lg:px-5 h-32 flex items-center gap-2.5">
          <Link
            href="/"
            className="flex items-center shrink-0 group"
            aria-label="Coin Atlas home"
          >
            <Image
              src="/logo.png"
              alt="Coin Atlas"
              width={420}
              height={168}
              priority
              className="h-28 sm:h-32 lg:h-[148px] w-auto object-contain transition-transform group-hover:scale-[1.02]"
              style={{
                filter:
                  "contrast(1.18) saturate(1.2) drop-shadow(0 1px 1px rgba(0,0,0,0.18))",
              }}
            />
          </Link>

          <nav className="hidden xl:flex items-center gap-0.5 text-[13px] font-semibold">
            {menuConfigs.map((cfg, idx) => (
              <NavMegaMenu
                key={cfg.id}
                config={cfg}
                align={idx >= menuConfigs.length - 2 ? "right" : "left"}
              />
            ))}
          </nav>

          <div className="flex-1" />

          <div className="hidden lg:flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
            <Link
              href="/?view=portfolio"
              className="inline-flex items-center gap-1 hover:text-[var(--text)]"
            >
              <span className="text-brand-500">◒</span>
              Portfolio
            </Link>
            <Link
              href="/?view=watchlist"
              className="inline-flex items-center gap-1 hover:text-[var(--text)]"
            >
              <span className="text-brand-500">★</span>
              Watchlist
            </Link>
          </div>

          <div className="hidden md:block w-56 xl:w-64">
            <SearchBar />
          </div>

          <button
            type="button"
            aria-label="Apps"
            className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border)] hover:bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
          </button>

          <Link
            href="/login"
            className="hidden sm:inline-flex items-center whitespace-nowrap shrink-0 px-4 h-9 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold transition-colors"
          >
            Log In
          </Link>

          <ProfileMenu />
        </div>
      </header>
    </>
  );
}
