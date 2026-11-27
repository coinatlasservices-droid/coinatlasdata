"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type SearchCoin = {
  id: string;
  name: string;
  symbol: string;
  market_cap_rank: number | null;
  thumb: string;
};

export default function SearchBar() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState<SearchCoin[]>([]);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    const term = q.trim();
    if (!term) {
      setResults([]);
      return;
    }
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const r = await fetch(
          `https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(term)}`,
          { signal: ctrl.signal }
        );
        const data = await r.json();
        setResults((data.coins ?? []).slice(0, 8));
      } catch {
        // ignored
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q]);

  return (
    <div ref={ref} className="relative">
      <div className="relative">
        <svg
          viewBox="0 0 24 24"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search coins…"
          className="w-full h-9 pl-9 pr-3 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] focus:bg-[var(--bg)] focus:border-brand-400 focus:outline-none text-sm transition-colors"
        />
      </div>

      {open && q.trim() && (
        <div className="absolute mt-2 left-0 right-0 rounded-xl border border-[var(--border)] bg-[var(--bg)] shadow-card overflow-hidden z-50">
          {loading && (
            <div className="px-3 py-3 text-sm text-[var(--text-muted)]">
              Searching…
            </div>
          )}
          {!loading && results.length === 0 && (
            <div className="px-3 py-3 text-sm text-[var(--text-muted)]">
              No results
            </div>
          )}
          {!loading &&
            results.map((c) => (
              <Link
                key={c.id}
                href={`/coin/${c.id}`}
                onClick={() => {
                  setOpen(false);
                  setQ("");
                }}
                className="flex items-center gap-3 px-3 py-2 hover:bg-[var(--bg-muted)] transition-colors"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.thumb}
                  alt=""
                  width={20}
                  height={20}
                  className="rounded-full"
                />
                <span className="font-medium text-sm truncate">{c.name}</span>
                <span className="text-xs text-[var(--text-muted)] uppercase">
                  {c.symbol}
                </span>
                {c.market_cap_rank && (
                  <span className="ml-auto text-xs text-[var(--text-muted)]">
                    #{c.market_cap_rank}
                  </span>
                )}
              </Link>
            ))}
        </div>
      )}
    </div>
  );
}
