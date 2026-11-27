"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { formatCurrency } from "@/lib/format";

type Point = { t: number; v: number };

type Props = {
  coinId: string;
  initialPrices: [number, number][];
  initialDays: number;
};

const RANGES: { label: string; days: number }[] = [
  { label: "24h", days: 1 },
  { label: "7d", days: 7 },
  { label: "30d", days: 30 },
  { label: "90d", days: 90 },
  { label: "1y", days: 365 },
  { label: "All", days: 3650 },
];

export default function PriceChart({
  coinId,
  initialPrices,
  initialDays,
}: Props) {
  const [days, setDays] = useState(initialDays);
  const [prices, setPrices] = useState<[number, number][]>(initialPrices);
  const [loading, setLoading] = useState(false);
  const [hover, setHover] = useState<Point | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(800);
  const height = 320;
  const padding = { top: 16, right: 16, bottom: 24, left: 56 };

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
      })
      .catch(() => {})
      .finally(() => !abort && setLoading(false));
    return () => {
      abort = true;
    };
  }, [days, coinId, initialDays, initialPrices]);

  const points = useMemo<Point[]>(
    () => prices.map(([t, v]) => ({ t, v })),
    [prices]
  );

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
    const min = Math.min(...points.map((p) => p.v));
    const max = Math.max(...points.map((p) => p.v));
    const range = max - min || 1;
    const innerW = width - padding.left - padding.right;
    const innerH = height - padding.top - padding.bottom;
    const stepX = innerW / (points.length - 1);
    const coords = points.map((p, i) => {
      const x = padding.left + i * stepX;
      const y = padding.top + innerH - ((p.v - min) / range) * innerH;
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
  }, [points, width, height, padding.left, padding.right, padding.top, padding.bottom]);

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
  const hoverX = hover
    ? padding.left + points.indexOf(hover) * stepX
    : null;
  const hoverY =
    hover && max !== min
      ? padding.top +
        (height - padding.top - padding.bottom) -
        ((hover.v - min) / (max - min)) *
          (height - padding.top - padding.bottom)
      : null;

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <div className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
            Price Chart
          </div>
          <div className="text-lg font-semibold">
            {hover ? formatCurrency(hover.v) : prices.length ? formatCurrency(prices[prices.length - 1][1]) : "—"}
            {hover && (
              <span className="ml-2 text-xs text-[var(--text-muted)] font-normal">
                {new Date(hover.t).toLocaleString()}
              </span>
            )}
          </div>
        </div>
        <div className="inline-flex rounded-lg border border-[var(--border)] overflow-hidden text-xs">
          {RANGES.map((r) => (
            <button
              key={r.label}
              onClick={() => setDays(r.days)}
              className={`px-3 py-1.5 transition-colors ${
                r.days === days
                  ? "bg-brand-500 text-white"
                  : "hover:bg-[var(--bg-muted)]"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div ref={wrapRef} className="relative">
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
            <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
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
                  {formatCurrency(t, { maximumFractionDigits: 2 })}
                </text>
              </g>
            );
          })}
          <path d={areaPath} fill="url(#area)" />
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
              <circle
                cx={hoverX}
                cy={hoverY}
                r={8}
                fill={color}
                opacity={0.2}
              />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
