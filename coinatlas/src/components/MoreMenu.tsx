"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { moreMenuSections } from "@/lib/categories";

type Props = {
  active?: boolean;
};

export default function MoreMenu({ active }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`relative whitespace-nowrap px-2.5 sm:px-3.5 py-3 text-[15px] font-medium transition-colors inline-flex items-center gap-1 ${
          active || open
            ? "text-[var(--text)]"
            : "text-[var(--text-muted)] hover:text-[var(--text)]"
        }`}
      >
        More
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          aria-hidden
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path
            d="M2 3.5 5 6.5 8 3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
        {(active || open) && (
          <span className="absolute left-2 right-2 -bottom-px h-0.5 bg-brand-500 rounded-full" />
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 sm:left-0 sm:right-auto top-full mt-1 w-64 rounded-xl border border-[var(--border)] bg-[var(--bg)] shadow-card overflow-hidden z-50 animate-fade-in"
        >
          <div className="max-h-[70vh] overflow-y-auto py-1.5">
            {moreMenuSections.map((section, si) => (
              <div key={si} className="py-1">
                {section.heading && (
                  <div className="px-3.5 pt-2 pb-1 text-[11px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">
                    {section.heading}
                  </div>
                )}
                <ul>
                  {section.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2 text-sm hover:bg-[var(--bg-subtle)] transition-colors"
                        role="menuitem"
                      >
                        {item.icon === "recycle" && (
                          <span
                            aria-hidden
                            className="text-positive text-base leading-none"
                          >
                            ♻
                          </span>
                        )}
                        {item.hot && (
                          <span
                            aria-hidden
                            className="text-orange-500 text-base leading-none"
                          >
                            ▲
                          </span>
                        )}
                        {!item.hot && item.icon !== "recycle" && (
                          <span
                            aria-hidden
                            className="inline-block w-4 h-4"
                          />
                        )}
                        <span className="text-[var(--text)]">{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {si < moreMenuSections.length - 1 && (
                  <div className="border-t border-[var(--border)] my-1" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
