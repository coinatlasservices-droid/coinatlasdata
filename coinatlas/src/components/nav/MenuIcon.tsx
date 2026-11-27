import type { ReactNode } from "react";

export type Tone =
  | "blue"
  | "orange"
  | "green"
  | "purple"
  | "pink"
  | "red"
  | "yellow"
  | "indigo"
  | "teal"
  | "cyan"
  | "amber"
  | "rose"
  | "violet";

const toneClasses: Record<Tone, string> = {
  blue: "bg-blue-500/15 text-blue-500",
  orange: "bg-orange-500/15 text-orange-500",
  green: "bg-emerald-500/15 text-emerald-500",
  purple: "bg-violet-500/15 text-violet-500",
  pink: "bg-pink-500/15 text-pink-500",
  red: "bg-rose-500/15 text-rose-500",
  yellow: "bg-yellow-500/15 text-yellow-500",
  indigo: "bg-indigo-500/15 text-indigo-500",
  teal: "bg-teal-500/15 text-teal-500",
  cyan: "bg-cyan-500/15 text-cyan-500",
  amber: "bg-amber-500/15 text-amber-600",
  rose: "bg-rose-500/15 text-rose-500",
  violet: "bg-violet-500/15 text-violet-500",
};

export type IconName =
  | "chart"
  | "list"
  | "clock"
  | "lock"
  | "leaf"
  | "globe"
  | "fire"
  | "sprout"
  | "trend-up"
  | "eye"
  | "gauge"
  | "chain"
  | "bar-chart"
  | "calendar"
  | "circle-dot"
  | "briefcase"
  | "swap"
  | "altseason"
  | "waves"
  | "btc"
  | "numbers"
  | "candles"
  | "bolt"
  | "file"
  | "mic"
  | "rss"
  | "hash"
  | "bell"
  | "smile"
  | "trophy"
  | "diamond"
  | "triangle"
  | "grid"
  | "triangles"
  | "box"
  | "code"
  | "image"
  | "tag"
  | "fund-flow";

const icons: Record<IconName, ReactNode> = {
  chart: (
    <path d="M3 17l5-5 4 4 8-9M21 7h-5M21 7v5" strokeLinecap="round" strokeLinejoin="round" />
  ),
  list: (
    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" strokeLinecap="round" />
  ),
  clock: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </g>
  ),
  lock: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 1 1 8 0v3" />
    </g>
  ),
  leaf: (
    <path d="M3 21c0-9 6-15 18-18-1 12-9 18-18 18zm0 0l9-9" strokeLinecap="round" strokeLinejoin="round" />
  ),
  globe: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </g>
  ),
  fire: (
    <path d="M13.5 1S15 4 15 6.5 13.66 10.5 12 10.5 9 8.5 9 6.5l.1-.8C7.5 7.6 6 10.5 6 13a6 6 0 1 0 12 0c0-4.6-2.5-9-4.5-12z" strokeLinejoin="round" />
  ),
  sprout: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21V11" />
      <path d="M12 11s-4-1-4-5c0 0 4 1 4 5z" />
      <path d="M12 11s4-1 4-5c0 0-4 1-4 5z" />
    </g>
  ),
  "trend-up": (
    <path d="M3 17l6-6 4 4 8-8M21 7h-6" strokeLinecap="round" strokeLinejoin="round" />
  ),
  eye: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </g>
  ),
  gauge: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 14a9 9 0 0 1 18 0" />
      <path d="M12 14l4-4" />
      <circle cx="12" cy="14" r="1.4" />
    </g>
  ),
  chain: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 14l4-4" />
      <path d="M14 7l1-1a4 4 0 1 1 5.5 5.5L18 14" />
      <path d="M10 17l-1 1a4 4 0 1 1-5.5-5.5L6 10" />
    </g>
  ),
  "bar-chart": (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 20V10M12 20V4M18 20v-6" />
    </g>
  ),
  calendar: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </g>
  ),
  "circle-dot": (
    <g strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </g>
  ),
  briefcase: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </g>
  ),
  swap: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8h14l-4-4" />
      <path d="M21 16H7l4 4" />
    </g>
  ),
  altseason: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12a9 9 0 0 1 18 0" />
      <path d="M12 3v18" />
    </g>
  ),
  waves: (
    <path d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0M2 18c2-4 4-4 6 0s4 4 6 0 4-4 6 0" strokeLinecap="round" strokeLinejoin="round" />
  ),
  btc: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M9 7h5a2 2 0 0 1 0 4H9zM9 11h6a2 2 0 0 1 0 4H9zM11 5v2M11 15v2M13 5v2M13 15v2" />
    </g>
  ),
  numbers: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 5h4v4H5zM15 5h4v4h-4zM5 15h4v4H5zM15 15h4v4h-4z" />
    </g>
  ),
  candles: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3v18M6 7h0M6 17h0M14 3v18M14 9h0M14 19h0" />
      <rect x="4" y="8" width="4" height="8" />
      <rect x="12" y="5" width="4" height="10" />
    </g>
  ),
  bolt: (
    <path d="M13 2L4 14h6l-1 8 10-12h-6l1-8z" strokeLinecap="round" strokeLinejoin="round" />
  ),
  file: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M8 13h8M8 17h6" />
    </g>
  ),
  mic: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </g>
  ),
  rss: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 5a14 14 0 0 1 14 14" />
      <path d="M5 11a8 8 0 0 1 8 8" />
      <circle cx="6" cy="18" r="1.4" fill="currentColor" />
    </g>
  ),
  hash: (
    <path d="M5 9h14M5 15h14M9 3l-2 18M17 3l-2 18" strokeLinecap="round" />
  ),
  bell: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M10 21a2 2 0 0 0 4 0" />
    </g>
  ),
  smile: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14c1.5 2 6.5 2 8 0" />
      <path d="M9 9h.01M15 9h.01" />
    </g>
  ),
  trophy: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 4h8v5a4 4 0 1 1-8 0z" />
      <path d="M8 6H4v2a3 3 0 0 0 3 3M16 6h4v2a3 3 0 0 1-3 3" />
      <path d="M10 17h4l1 4H9z" />
    </g>
  ),
  diamond: (
    <path d="M12 2l9 8-9 12L3 10z" strokeLinejoin="round" />
  ),
  triangle: (
    <path d="M12 4l9 16H3z" strokeLinejoin="round" />
  ),
  grid: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="7" r="2" />
      <circle cx="17" cy="7" r="2" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </g>
  ),
  triangles: (
    <g strokeLinejoin="round">
      <path d="M7 14l-3 6h6z" />
      <path d="M17 14l-3 6h6z" />
    </g>
  ),
  box: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7l9-4 9 4-9 4-9-4z" />
      <path d="M3 7v10l9 4 9-4V7" />
      <path d="M12 11v10" />
    </g>
  ),
  code: (
    <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" strokeLinecap="round" strokeLinejoin="round" />
  ),
  image: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="11" r="2" />
      <path d="M21 17l-6-6-8 8" />
    </g>
  ),
  tag: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12V4h8l10 10-8 8L3 12z" />
      <circle cx="8" cy="9" r="1.4" fill="currentColor" />
    </g>
  ),
  "fund-flow": (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h12l-3-3M20 17H8l3 3" />
    </g>
  ),
};

type Props = {
  name: IconName;
  tone: Tone;
  size?: number;
};

export default function MenuIcon({ name, tone, size = 36 }: Props) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full shrink-0 ${toneClasses[tone]}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg
        width={size * 0.5}
        height={size * 0.5}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        {icons[name]}
      </svg>
    </span>
  );
}
