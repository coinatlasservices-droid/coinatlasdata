"use client";

import { useWatchlist } from "@/lib/watchlist";

type Props = {
  id: string;
  compact?: boolean;
};

export default function WatchlistButton({ id, compact }: Props) {
  const w = useWatchlist();
  const active = w.ready && w.has(id);

  if (compact) {
    return (
      <button
        type="button"
        onClick={() => w.toggle(id)}
        aria-pressed={active}
        aria-label={active ? "Remove from watchlist" : "Add to watchlist"}
        className={`inline-flex items-center gap-1 px-1.5 h-6 rounded-md text-xs font-semibold transition-colors ${
          active
            ? "text-yellow-500"
            : "text-[var(--text-muted)] hover:text-[var(--text)]"
        } hover:bg-[var(--bg-muted)]`}
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill={active ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
        {active ? "Saved" : "Save"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => w.toggle(id)}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--bg-muted)] text-sm font-semibold transition-colors ${
        active ? "text-yellow-500" : ""
      }`}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
      {active ? "Watching" : "Add to watchlist"}
    </button>
  );
}
