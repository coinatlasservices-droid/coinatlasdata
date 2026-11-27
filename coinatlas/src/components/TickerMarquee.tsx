"use client";

import { useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { formatCurrency } from "@/lib/format";

export type TickerItem = {
  id: string;
  symbol: string;
  price: number;
  changePct: number;
  image: string;
};

type Props = {
  items: TickerItem[];
  /** Seconds for one full loop. Lower = faster. */
  durationSeconds?: number;
  /** "left" scrolls right→left (CMC-style). "right" scrolls left→right. */
  direction?: "left" | "right";
};

export default function TickerMarquee({
  items,
  durationSeconds = 60,
  direction = "left",
}: Props) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selectedCoin = searchParams.get("coin");

  const handleSelect = (id: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (params.get("coin") === id) {
      params.delete("coin");
    } else {
      params.set("coin", id);
    }
    const q = params.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  };

  if (!items.length) return null;

  // Duplicate the list so the translate animation can loop seamlessly.
  const loop = [...items, ...items];

  const pause = () => {
    if (trackRef.current) trackRef.current.style.animationPlayState = "paused";
  };
  const resume = () => {
    if (trackRef.current) trackRef.current.style.animationPlayState = "running";
  };

  return (
    <div
      className="group relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)]"
      aria-label="Live cryptocurrency price ticker"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
    >
      {/* Edge fades so items dissolve in/out instead of clipping hard. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-12 z-10 bg-gradient-to-r from-[var(--bg-subtle)] to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-12 z-10 bg-gradient-to-l from-[var(--bg-subtle)] to-transparent"
      />

      <div
        ref={trackRef}
        className="flex w-max ticker-track"
        style={{
          animationName: direction === "left" ? "tickerScrollLeft" : "tickerScrollRight",
          animationDuration: `${durationSeconds}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
        }}
      >
        {loop.map((c, idx) => {
          const positive = c.changePct >= 0;
          const isActive = selectedCoin === c.id;
          return (
            <button
              type="button"
              key={`${c.id}-${idx}`}
              onClick={() => handleSelect(c.id)}
              aria-label={`Show ${c.symbol.toUpperCase()} details`}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs whitespace-nowrap transition-colors cursor-pointer touch-manipulation select-none ${
                isActive
                  ? "bg-[var(--bg-muted)] ring-1 ring-inset ring-brand-500/50"
                  : "hover:bg-[var(--bg-muted)]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image}
                alt=""
                width={16}
                height={16}
                loading="lazy"
                decoding="async"
                className="rounded-full"
              />
              <span className="font-semibold uppercase tracking-wide text-[var(--text)]">
                {c.symbol}
              </span>
              <span className="text-[var(--text)] tabular-nums">
                {formatCurrency(c.price)}
              </span>
              <span
                className={`inline-flex items-center gap-0.5 font-medium tabular-nums ${
                  positive ? "text-positive" : "text-negative"
                }`}
              >
                <svg width="8" height="8" viewBox="0 0 10 10" aria-hidden>
                  {positive ? (
                    <path d="M1 7l4-4 4 4z" fill="currentColor" />
                  ) : (
                    <path d="M1 3l4 4 4-4z" fill="currentColor" />
                  )}
                </svg>
                {Math.abs(c.changePct).toFixed(2)}%
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
