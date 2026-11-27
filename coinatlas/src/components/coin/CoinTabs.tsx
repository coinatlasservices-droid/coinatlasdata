"use client";

import { useState, type ReactNode } from "react";

export type CoinTab = {
  key: string;
  label: string;
  content: ReactNode;
  badge?: string;
};

type Props = {
  tabs: CoinTab[];
  initial?: string;
};

export default function CoinTabs({ tabs, initial }: Props) {
  const [active, setActive] = useState(initial ?? tabs[0]?.key);
  const activeTab = tabs.find((t) => t.key === active) ?? tabs[0];

  return (
    <div>
      <div className="border-b border-[var(--border)] overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1 min-w-max">
          {tabs.map((t) => {
            const isActive = t.key === active;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setActive(t.key)}
                className={`relative px-4 py-3 text-[15px] font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[var(--text)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {t.label}
                  {t.badge && (
                    <span className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-md bg-brand-500 text-white">
                      {t.badge}
                    </span>
                  )}
                </span>
                {isActive && (
                  <span className="absolute left-2 right-2 -bottom-px h-0.5 bg-brand-500 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-5">{activeTab?.content}</div>
    </div>
  );
}
