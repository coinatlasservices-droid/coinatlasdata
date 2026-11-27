"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Sparkline from "./Sparkline";
import PercentChange from "./PercentChange";
import { formatCompactCurrency, formatCurrency } from "@/lib/format";

type PanelData = {
  id: string;
  name: string;
  symbol: string;
  image: string;
  price: number;
  changePct: number;
  marketCap: number;
  volume24h: number;
  prices: [number, number][];
  tickers: {
    name: string;
    identifier: string;
    pair: string;
    price: number;
    volume: number;
    trustScore: string | null;
    tradeUrl: string | null;
  }[];
};

const trustDot: Record<string, string> = {
  green: "bg-positive",
  yellow: "bg-yellow-400",
  red: "bg-negative",
};

const CHART_RANGES = [
  { label: "24h", days: 1 },
  { label: "7d", days: 7 },
  { label: "30d", days: 30 },
  { label: "90d", days: 90 },
] as const;

export default function CoinDetailPanel() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const coinId = searchParams.get("coin");

  const [data, setData] = useState<PanelData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chartDays, setChartDays] = useState(7);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("coin");
    const q = params.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  }, [pathname, router, searchParams]);

  useEffect(() => {
    if (!coinId) {
      setData(null);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setChartDays(7);

    fetch(`/api/coin-panel?id=${encodeURIComponent(coinId)}&days=7`)
      .then(async (res) => {
        if (!res.ok) {
          const j = await res.json().catch(() => ({}));
          throw new Error(j.error ?? `HTTP ${res.status}`);
        }
        return res.json() as Promise<PanelData>;
      })
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch((e) => {
        if (!cancelled) {
          setError((e as Error).message);
          setData(null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [coinId]);

  useEffect(() => {
    if (!coinId || !data || chartDays === 7) return;
    let cancelled = false;
    setLoading(true);
    fetch(
      `/api/coin-panel?id=${encodeURIComponent(coinId)}&days=${chartDays}`
    )
      .then((r) => r.json())
      .then((json: PanelData) => {
        if (!cancelled && json.prices) {
          setData((prev) =>
            prev ? { ...prev, prices: json.prices } : prev
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [chartDays, coinId, data?.id]);

  useEffect(() => {
    if (!coinId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [coinId, close]);

  useEffect(() => {
    if (coinId && panelRef.current) {
      panelRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [coinId, data?.id]);

  const sparkPrices = useMemo(
    () => (data?.prices ?? []).map(([, v]) => v),
    [data?.prices]
  );

  if (!coinId) return null;

  return (
    <section
      ref={panelRef}
      className="border-b border-[var(--border)] bg-[var(--bg)] animate-fade-in"
      aria-label="Selected coin details"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          {data ? (
            <div className="flex items-center gap-3 min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.image}
                alt=""
                width={40}
                height={40}
                className="rounded-full shrink-0"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-bold truncate">{data.name}</h2>
                  <span className="text-xs font-semibold uppercase text-[var(--text-muted)]">
                    {data.symbol}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-bold tabular-nums">
                    {formatCurrency(data.price)}
                  </span>
                  <PercentChange value={data.changePct} className="text-sm" />
                </div>
                <div className="flex flex-wrap gap-4 mt-1 text-xs text-[var(--text-muted)]">
                  <span>
                    Mkt Cap{" "}
                    <strong className="text-[var(--text)]">
                      {formatCompactCurrency(data.marketCap)}
                    </strong>
                  </span>
                  <span>
                    Vol (24h){" "}
                    <strong className="text-[var(--text)]">
                      {formatCompactCurrency(data.volume24h)}
                    </strong>
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full skeleton" />
              <div className="space-y-2">
                <div className="h-5 w-32 skeleton" />
                <div className="h-7 w-24 skeleton" />
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 shrink-0">
            {data && (
              <Link
                href={`/coin/${data.id}`}
                className="text-xs font-semibold text-brand-500 hover:text-brand-600 hover:underline"
              >
                Full page →
              </Link>
            )}
            <button
              type="button"
              onClick={close}
              aria-label="Close coin panel"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border)] hover:bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            >
              ×
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-negative/30 bg-negative/10 text-negative px-4 py-3 text-sm mb-4">
            Couldn&apos;t load coin data ({error}). Try again in a moment.
          </div>
        )}

        {/* Chart + Exchanges grid */}
        <div className="grid lg:grid-cols-5 gap-4">
          {/* Price chart */}
          <div className="lg:col-span-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Price Chart
              </span>
              <div className="inline-flex rounded-lg border border-[var(--border)] overflow-hidden text-xs">
                {CHART_RANGES.map((r) => (
                  <button
                    key={r.label}
                    type="button"
                    onClick={() => setChartDays(r.days)}
                    className={`px-2.5 py-1 transition-colors ${
                      chartDays === r.days
                        ? "bg-brand-500 text-white"
                        : "hover:bg-[var(--bg-muted)]"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full" style={{ minHeight: 180 }}>
              {loading && !sparkPrices.length && (
                <div className="absolute inset-0 flex items-center justify-center text-xs text-[var(--text-muted)]">
                  Loading chart…
                </div>
              )}
              {sparkPrices.length >= 2 ? (
                <Sparkline
                  data={sparkPrices}
                  width={900}
                  height={180}
                  className="w-full h-[180px]"
                />
              ) : !loading ? (
                <div className="h-[180px] flex items-center justify-center text-xs text-[var(--text-muted)]">
                  No chart data available
                </div>
              ) : null}
              {loading && sparkPrices.length > 0 && (
                <div className="absolute inset-0 bg-[var(--bg-subtle)]/50 backdrop-blur-[1px] flex items-center justify-center text-xs text-[var(--text-muted)]">
                  Updating…
                </div>
              )}
            </div>
          </div>

          {/* Exchanges */}
          <div className="lg:col-span-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b border-[var(--border)]">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Exchanges
              </h3>
              <p className="text-[10px] text-[var(--text-muted)] mt-0.5">
                Top markets by 24h volume
              </p>
            </div>

            <div className="overflow-y-auto max-h-[220px] flex-1">
              {loading && !data?.tickers?.length ? (
                <div className="p-4 space-y-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="h-8 skeleton" />
                  ))}
                </div>
              ) : (
                <table className="w-full text-xs">
                  <thead className="text-[var(--text-muted)] sticky top-0 bg-[var(--bg-subtle)]">
                    <tr>
                      <th className="px-3 py-2 text-left font-medium">#</th>
                      <th className="px-3 py-2 text-left font-medium">
                        Exchange
                      </th>
                      <th className="px-3 py-2 text-left font-medium">Pair</th>
                      <th className="px-3 py-2 text-right font-medium">
                        Price
                      </th>
                      <th className="px-3 py-2 text-right font-medium">
                        Vol
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(data?.tickers ?? []).map((t, i) => (
                      <tr
                        key={`${t.identifier}-${t.pair}-${i}`}
                        className="border-t border-[var(--border)] hover:bg-[var(--bg-muted)]"
                      >
                        <td className="px-3 py-2 text-[var(--text-muted)]">
                          {i + 1}
                        </td>
                        <td className="px-3 py-2">
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 ${
                                trustDot[t.trustScore ?? ""] ??
                                "bg-[var(--text-muted)]"
                              }`}
                            />
                            {t.tradeUrl ? (
                              <a
                                href={t.tradeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold hover:text-brand-600 truncate max-w-[90px] inline-block"
                              >
                                {t.name}
                              </a>
                            ) : (
                              <span className="font-semibold truncate max-w-[90px] inline-block">
                                {t.name}
                              </span>
                            )}
                          </span>
                        </td>
                        <td className="px-3 py-2 font-mono text-[10px]">
                          {t.pair}
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums">
                          {formatCurrency(t.price)}
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums text-[var(--text-muted)]">
                          {formatCompactCurrency(t.volume)}
                        </td>
                      </tr>
                    ))}
                    {!loading && data && data.tickers.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-4 py-8 text-center text-[var(--text-muted)]"
                        >
                          No exchange data found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
