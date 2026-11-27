"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { formatCompactCurrency, formatCurrency } from "@/lib/format";

type Point = { t: number; v: number };

type Mode = "price" | "mcap";

type Props = {
  coinId: string;
  initialPrices: [number, number][];
  initialMarketCaps?: [number, number][];
  initialDays: number;
};

const RANGES: { label: string; days: number }[] = [
  { label: "24h", days: 1 },
  { label: "1W", days: 7 },
  { label: "1M", days: 30 },
  { label: "1Y", days: 365 },
  { label: "All", days: 3650 },
];

export default function CoinChartPanel({
  coinId,
  initialPrices,
  initialMarketCaps,
  initialDays,
}: Props) {
  const [days, setDays] = useState(initialDays);
  const [mode, setMode] = useState<Mode>("price");
  const [log, setLog] = useState(false);
  const [prices, setPrices] = useState<[number, number][]>(initialPrices);
  const [mcaps, setMcaps] = useState<[number, number][]>(
    initialMarketCaps ?? []
  );
  const [loading, setLoading] = useState(false);
  const [hover, setHover] = useState<Point | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(800);
  const height = 360;
  const padding = { top: 16, right: 20, bottom: 28, left: 64 };

  useEffect(() => {
    if (!wrapRef.current) return;
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) setWidth(e.contentRect.width);
    });
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (days === initialDays) {
      setPrices(initialPrices);
      if (initialMarketCaps) setMcaps(initialMarketCaps);
      return;
    }
    let abort = false;
    setLoading(true);
    fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
    )
      .then((r) => r.json())
      .then((d) => {
        if (abort) return;
        setPrices(d.prices ?? []);
        setMcaps(d.market_caps ?? []);
      })
      .catch(() => {})
      .finally(() => !abort && setLoading(false));
    return () => {
      abort = true;
    };
  }, [days, coinId, initialDays, initialPrices, initialMarketCaps]);

  const source = mode === "price" ? prices : mcaps;
  const points = useMemo<Point[]>(
    () => source.map(([t, v]) => ({ t, v })),
    [source]
  );

  const transform = (v: number) => (log ? Math.log10(Math.max(v, 1e-9)) : v);

  const { path, areaPath, min, max, color, areaColor } = useMemo(() => {
    if (points.length < 2) {
      return {
        path: "",
        areaPath: "",
        min: 0,
        max: 0,
        color: "#16c784",
        areaColor: "rgba(22,199,132,0.16)",
      };
    }
    const ys = points.map((p) => transform(p.v));
    const min = Math.min(...ys);
    const max = Math.max(...ys);
    const range = max - min || 1;
    const innerW = width - padding.left - padding.right;
    const innerH = height - padding.top - padding.bottom;
    const stepX = innerW / (points.length - 1);
    const coords = points.map((p, i) => {
      const y =
        padding.top + innerH - ((transform(p.v) - min) / range) * innerH;
      const x = padding.left + i * stepX;
      return [x, y] as const;
    });
    const path = coords
      .map(([x, y], i) => (i === 0 ? `M${x},${y}` : `L${x},${y}`))
      .join(" ");
    const last = points[points.length - 1].v;
    const first = points[0].v;
    const positive = last >= first;
    const color = positive ? "#16c784" : "#ea3943";
    const areaColor = positive
      ? "rgba(22,199,132,0.18)"
      : "rgba(234,57,67,0.16)";
    const areaPath =
      path +
      ` L${padding.left + (points.length - 1) * stepX},${height - padding.bottom} L${padding.left},${height - padding.bottom} Z`;
    return { path, areaPath, min, max, color, areaColor };
  }, [points, width, log]);

  function onMove(e: React.MouseEvent<SVGSVGElement>) {
    const rect = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const innerW = width - padding.left - padding.right;
    const ratio = (x - padding.left) / innerW;
    if (ratio < 0 || ratio > 1) return setHover(null);
    const idx = Math.round(ratio * (points.length - 1));
    setHover(points[idx] ?? null);
  }

  const yTicks = useMemo(() => {
    if (max === min) return [];
    const arr: number[] = [];
    const count = 5;
    for (let i = 0; i <= count; i++) {
      arr.push(min + ((max - min) * i) / count);
    }
    return arr;
  }, [min, max]);

  const innerW = width - padding.left - padding.right;
  const stepX = points.length > 1 ? innerW / (points.length - 1) : 0;
  const hoverIdx = hover ? points.indexOf(hover) : -1;
  const hoverX = hoverIdx >= 0 ? padding.left + hoverIdx * stepX : null;
  const hoverY =
    hover && max !== min
      ? padding.top +
        (height - padding.top - padding.bottom) -
        ((transform(hover.v) - min) / (max - min)) *
          (height - padding.top - padding.bottom)
      : null;

  const fmt = mode === "price" ? formatCurrency : formatCompactCurrency;
  const lastValue = points.length ? points[points.length - 1].v : 0;
  const headlineValue = hover ? hover.v : lastValue;

  const segBase = "px-3 py-1.5 text-xs font-semibold rounded-md transition-colors";
  const segActive = "bg-[var(--bg)] text-[var(--text)] shadow-card";
  const segIdle = "text-[var(--text-muted)] hover:text-[var(--text)]";

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-[var(--bg-muted)] p-1 gap-0.5">
            <button
              type="button"
              onClick={() => setMode("price")}
              className={`${segBase} ${mode === "price" ? segActive : segIdle}`}
            >
              Price
            </button>
            <button
              type="button"
              onClick={() => setMode("mcap")}
              className={`${segBase} ${mode === "mcap" ? segActive : segIdle}`}
            >
              Mkt Cap
            </button>
          </div>
          <button
            type="button"
            onClick={() => setLog((l) => !l)}
            className={`${segBase} ${log ? "bg-brand-500 text-white" : "text-[var(--text-muted)] hover:text-[var(--text)]"}`}
            aria-pressed={log}
          >
            Log
          </button>
        </div>

        <div className="inline-flex rounded-lg bg-[var(--bg-muted)] p-1 gap-0.5">
          {RANGES.map((r) => (
            <button
              key={r.label}
              onClick={() => setDays(r.days)}
              className={`${segBase} ${
                r.days === days ? segActive : segIdle
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-baseline justify-between">
        <div>
          <div className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
            {mode === "price" ? "Price" : "Market Cap"}
          </div>
          <div className="text-2xl font-bold tabular-nums">
            {fmt(headlineValue)}
          </div>
          {hover && (
            <div className="text-xs text-[var(--text-muted)]">
              {new Date(hover.t).toLocaleString()}
            </div>
          )}
        </div>
      </div>

      <div ref={wrapRef} className="relative mt-3">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center text-xs text-[var(--text-muted)] z-10 bg-[var(--bg)]/40 backdrop-blur-[1px]">
            Loading…
          </div>
        )}
        <svg
          width={width}
          height={height}
          onMouseMove={onMove}
          onMouseLeave={() => setHover(null)}
          className="block"
        >
          <defs>
            <linearGradient id="coinarea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={areaColor} />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          {yTicks.map((t, i) => {
            const innerH = height - padding.top - padding.bottom;
            const y =
              max === min
                ? height / 2
                : padding.top + innerH - ((t - min) / (max - min)) * innerH;
            const labelValue = log ? Math.pow(10, t) : t;
            return (
              <g key={i}>
                <line
                  x1={padding.left}
                  x2={width - padding.right}
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  className="text-[var(--border)]"
                  strokeDasharray="2 4"
                />
                <text
                  x={padding.left - 8}
                  y={y}
                  textAnchor="end"
                  dominantBaseline="middle"
                  className="fill-[var(--text-muted)]"
                  fontSize={10}
                >
                  {mode === "mcap"
                    ? formatCompactCurrency(labelValue)
                    : formatCurrency(labelValue, { maximumFractionDigits: 2 })}
                </text>
              </g>
            );
          })}
          <path d={areaPath} fill="url(#coinarea)" />
          <path d={path} fill="none" stroke={color} strokeWidth={1.8} />
          {hoverX !== null && hoverY !== null && (
            <>
              <line
                x1={hoverX}
                x2={hoverX}
                y1={padding.top}
                y2={height - padding.bottom}
                stroke="currentColor"
                className="text-[var(--text-muted)]"
                strokeDasharray="2 3"
              />
              <circle cx={hoverX} cy={hoverY} r={4} fill={color} />
              <circle cx={hoverX} cy={hoverY} r={8} fill={color} opacity={0.2} />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
