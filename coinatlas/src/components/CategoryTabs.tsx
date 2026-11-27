"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import MoreMenu from "./MoreMenu";

const tabs = [
  { key: "", label: "Top" },
  { key: "trending", label: "Trending" },
  { key: "watchlist", label: "Watchlist" },
  { key: "prediction-markets", label: "Prediction Markets", badge: true },
  { key: "most-visited", label: "Most Visited" },
  { key: "new", label: "New" },
];

export default function CategoryTabs() {
  const sp = useSearchParams();
  const current = sp.get("view") ?? "";
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-4 border-b border-[var(--border)]">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mb-px">
        {tabs.map((t) => {
          const active = current === t.key;
          const href = t.key ? `/?view=${t.key}` : "/";
          return (
            <Link
              key={t.label}
              href={href}
              className={`relative whitespace-nowrap px-2.5 sm:px-3.5 py-3 text-[15px] font-medium transition-colors ${
                active
                  ? "text-[var(--text)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <span className="inline-flex items-center gap-1">
                {t.label}
                {t.badge && (
                  <span className="mt-[-8px] h-1.5 w-1.5 rounded-full bg-brand-500" />
                )}
              </span>
              {active && (
                <span className="absolute left-2 right-2 -bottom-px h-0.5 bg-brand-500 rounded-full" />
              )}
            </Link>
          );
        })}
        <MoreMenu />
      </div>
    </div>
  );
}
