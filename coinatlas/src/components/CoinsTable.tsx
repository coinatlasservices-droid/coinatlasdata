"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Coin } from "@/lib/api";
import {
  formatCompactCurrency,
  formatCurrency,
  formatNumber,
} from "@/lib/format";
import { getAtlantisBuyUrl } from "@/lib/atlantisTrade";
import PercentChange from "./PercentChange";
import Sparkline from "./Sparkline";
import { useWatchlist } from "@/lib/watchlist";

type SortKey =
  | "rank"
  | "name"
  | "price"
  | "1h"
  | "24h"
  | "7d"
  | "market_cap"
  | "volume"
  | "supply";

type Props = {
  coins: Coin[];
  view?: string;
};

export default function CoinsTable({ coins, view }: Props) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("rank");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [tf, setTf] = useState<"1h" | "24h" | "7d">("24h");
  const watch = useWatchlist();

  function navigateToCoin(e: React.MouseEvent<HTMLElement>, href: string) {
    if (e.defaultPrevented) return;
    // Links and row controls keep their own behavior; the rest of the row opens the coin page.
    const target = e.target as HTMLElement;
    if (target.closest("a") || target.closest("[data-row-stop]")) return;
    // Open in new tab on cmd/ctrl/middle-click from the actual coin name link.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    router.push(href);
  }

  // Reset sort when view changes so gainers/losers respect order
  useEffect(() => {
    if (view === "gainers" || view === "losers") {
      setSortKey("rank");
      setSortDir("asc");
    }
  }, [view]);

  const filtered = useMemo(() => {
    let list = coins.slice();
    if (view === "gainers") {
      list = list
        .filter((c) => typeof c.price_change_percentage_24h === "number")
        .sort(
          (a, b) =>
            (b.price_change_percentage_24h ?? 0) -
            (a.price_change_percentage_24h ?? 0)
        );
    } else if (view === "losers") {
      list = list
        .filter((c) => typeof c.price_change_percentage_24h === "number")
        .sort(
          (a, b) =>
            (a.price_change_percentage_24h ?? 0) -
            (b.price_change_percentage_24h ?? 0)
        );
    } else if (view === "watchlist") {
      list = list.filter((c) => watch.has(c.id));
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.symbol.toLowerCase().includes(q)
      );
    }
    return list;
  }, [coins, view, query, watch]);

  const sorted = useMemo(() => {
    if (view === "gainers" || view === "losers") return filtered;
    const dir = sortDir === "asc" ? 1 : -1;
    const arr = filtered.slice();
    arr.sort((a, b) => {
      const get = (c: Coin) => {
        switch (sortKey) {
          case "rank":
            return c.market_cap_rank ?? 999999;
          case "name":
            return c.name.toLowerCase();
          case "price":
            return c.current_price ?? 0;
          case "1h":
            return c.price_change_percentage_1h_in_currency ?? 0;
          case "24h":
            return c.price_change_percentage_24h_in_currency ?? 0;
          case "7d":
            return c.price_change_percentage_7d_in_currency ?? 0;
          case "market_cap":
            return c.market_cap ?? 0;
          case "volume":
            return c.total_volume ?? 0;
          case "supply":
            return c.circulating_supply ?? 0;
        }
      };
      const av = get(a);
      const bv = get(b);
      if (typeof av === "string" && typeof bv === "string") {
        return av.localeCompare(bv) * dir;
      }
      return ((av as number) - (bv as number)) * dir;
    });
    return arr;
  }, [filtered, sortKey, sortDir, view]);

  function toggleSort(k: SortKey) {
    if (k === sortKey) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(k);
      setSortDir(k === "rank" || k === "name" ? "asc" : "desc");
    }
  }

  const pctKey =
    tf === "1h"
      ? "price_change_percentage_1h_in_currency"
      : tf === "7d"
      ? "price_change_percentage_7d_in_currency"
      : "price_change_percentage_24h_in_currency";

  const headers: { key: SortKey; label: string; align?: "right" }[] = [
    { key: "rank", label: "#" },
    { key: "name", label: "Name" },
    { key: "price", label: "Price", align: "right" },
    { key: "1h", label: "1h %", align: "right" },
    { key: "24h", label: "24h %", align: "right" },
    { key: "7d", label: "7d %", align: "right" },
    { key: "market_cap", label: "Market Cap", align: "right" },
    { key: "volume", label: "Volume (24h)", align: "right" },
    { key: "supply", label: "Circulating Supply", align: "right" },
  ];

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-4">
      <div className="flex flex-wrap gap-3 items-center justify-between mb-3">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg)] p-0.5 text-xs">
          {(["1h", "24h", "7d"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTf(t)}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                tf === t
                  ? "bg-[var(--bg-muted)] text-[var(--text)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-72">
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
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name or symbol…"
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] focus:bg-[var(--bg)] focus:border-brand-400 focus:outline-none text-sm transition-colors"
          />
        </div>
      </div>

      <div className="rounded-xl border border-[var(--border)] overflow-hidden bg-[var(--bg)]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-[var(--text-muted)] text-xs">
                <th className="px-2 py-3 w-8" />
                {headers.map((h) => {
                  const active = sortKey === h.key;
                  return (
                    <th
                      key={h.key}
                      onClick={() => toggleSort(h.key)}
                      className={`px-3 py-3 font-medium select-none cursor-pointer hover:text-[var(--text)] ${
                        h.align === "right" ? "text-right" : "text-left"
                      } ${h.key === "rank" ? "w-12" : ""}`}
                    >
                      <span className="inline-flex items-center gap-1">
                        {h.label}
                        {active && (
                          <svg width="10" height="10" viewBox="0 0 10 10">
                            {sortDir === "asc" ? (
                              <path d="M1 7l4-4 4 4z" fill="currentColor" />
                            ) : (
                              <path d="M1 3l4 4 4-4z" fill="currentColor" />
                            )}
                          </svg>
                        )}
                      </span>
                    </th>
                  );
                })}
                <th className="px-3 py-3 text-right font-medium">Last 7d</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((c) => {
                const spark = c.sparkline_in_7d?.price ?? [];
                const starred = watch.ready && watch.has(c.id);
                const coinHref = `/coin/${encodeURIComponent(c.id)}`;
                return (
                  <tr
                    key={c.id}
                    onClick={(e) => navigateToCoin(e, coinHref)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        router.push(coinHref);
                      }
                    }}
                    tabIndex={0}
                    role="link"
                    aria-label={`View ${c.name}`}
                    className="border-t border-[var(--border)] hover:bg-[var(--bg-subtle)] focus:bg-[var(--bg-subtle)] focus:outline-none cursor-pointer transition-colors"
                  >
                    <td className="px-2 py-3.5 align-middle">
                      <button
                        data-row-stop
                        onClick={(e) => {
                          e.stopPropagation();
                          watch.toggle(c.id);
                        }}
                        aria-label={
                          starred ? "Remove from watchlist" : "Add to watchlist"
                        }
                        className={`p-1 rounded-md hover:bg-[var(--bg-muted)] transition-colors ${
                          starred ? "text-yellow-400" : "text-[var(--text-muted)]"
                        }`}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill={starred ? "currentColor" : "none"}
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      </button>
                    </td>
                    <td className="px-3 py-3.5 text-[var(--text-muted)] text-xs tabular-nums">
                      {c.market_cap_rank ?? "—"}
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <Link
                          href={coinHref}
                          className="flex items-center gap-2.5 min-w-0 group"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={c.image}
                            alt=""
                            width={26}
                            height={26}
                            className="rounded-full shrink-0"
                            loading="lazy"
                          />
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-semibold truncate group-hover:text-brand-500">
                              {c.name}
                            </span>
                            <span className="text-xs text-[var(--text-muted)] uppercase tabular-nums">
                              {c.symbol}
                            </span>
                          </div>
                        </Link>
                        <a
                          href={getAtlantisBuyUrl({ id: c.id, symbol: c.symbol })}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-row-stop
                          onClick={(e) => e.stopPropagation()}
                          className="ml-2 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full border border-brand-400/40 text-brand-600 dark:text-brand-300 bg-brand-50 dark:bg-brand-900/30 hover:bg-brand-500 hover:text-white hover:border-brand-500 cursor-pointer transition-colors"
                        >
                          Buy
                        </a>
                      </div>
                    </td>
                    <td className="px-3 py-3.5 text-right font-medium tabular-nums">
                      {formatCurrency(c.current_price)}
                    </td>
                    <td className={`px-3 py-3.5 text-right ${tf === "1h" ? "font-semibold" : ""}`}>
                      <PercentChange
                        value={c.price_change_percentage_1h_in_currency}
                      />
                    </td>
                    <td className={`px-3 py-3.5 text-right ${tf === "24h" ? "font-semibold" : ""}`}>
                      <PercentChange
                        value={c.price_change_percentage_24h_in_currency}
                      />
                    </td>
                    <td className={`px-3 py-3.5 text-right ${tf === "7d" ? "font-semibold" : ""}`}>
                      <PercentChange
                        value={c.price_change_percentage_7d_in_currency}
                      />
                    </td>
                    <td className="px-3 py-3.5 text-right tabular-nums">
                      {formatCompactCurrency(c.market_cap)}
                    </td>
                    <td className="px-3 py-3.5 text-right tabular-nums">
                      {formatCompactCurrency(c.total_volume)}
                    </td>
                    <td className="px-3 py-3.5 text-right tabular-nums">
                      <div className="flex flex-col items-end">
                        <span>
                          {formatNumber(c.circulating_supply)}{" "}
                          <span className="text-[var(--text-muted)] uppercase text-xs">
                            {c.symbol}
                          </span>
                        </span>
                        {c.max_supply ? (
                          <div className="mt-1 w-24 h-1 rounded-full bg-[var(--bg-muted)] overflow-hidden">
                            <div
                              className="h-full bg-brand-500"
                              style={{
                                width: `${Math.min(
                                  100,
                                  (c.circulating_supply / c.max_supply) * 100
                                )}%`,
                              }}
                            />
                          </div>
                        ) : null}
                      </div>
                    </td>
                    <td className="px-3 py-3.5 text-right">
                      <div className="flex justify-end">
                        <Sparkline data={spark} width={140} height={40} />
                      </div>
                    </td>
                  </tr>
                );
              })}
              {sorted.length === 0 && (
                <tr>
                  <td
                    colSpan={11}
                    className="px-4 py-12 text-center text-[var(--text-muted)]"
                  >
                    {view === "watchlist"
                      ? "Your watchlist is empty. Tap the star next to any coin to add it."
                      : "No coins match your search."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
