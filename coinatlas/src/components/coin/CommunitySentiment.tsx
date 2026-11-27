"use client";

import { useEffect, useState } from "react";

type Props = {
  id: string;
};

type Vote = "bull" | "bear" | null;

export default function CommunitySentiment({ id }: Props) {
  const [vote, setVote] = useState<Vote>(null);

  // Stable pseudo-random base sentiment derived from the coin id so it's
  // consistent across renders without external data. Local user votes nudge
  // the displayed ratio so the widget feels live.
  const base = (() => {
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
    const raw = ((h % 100) + 100) % 100;
    return 40 + Math.round((raw / 100) * 45); // 40-85 bullish
  })();

  const [bull, setBull] = useState(base);

  useEffect(() => {
    const v = localStorage.getItem(`coinatlas-sent-${id}`) as Vote;
    if (v === "bull" || v === "bear") {
      setVote(v);
      setBull((b) => Math.max(5, Math.min(95, b + (v === "bull" ? 4 : -4))));
    }
  }, [id]);

  function cast(v: Vote) {
    if (!v || vote === v) return;
    setVote(v);
    setBull((b) =>
      Math.max(5, Math.min(95, b + (v === "bull" ? 4 : -4)))
    );
    try {
      localStorage.setItem(`coinatlas-sent-${id}`, v);
    } catch {}
  }

  const bear = 100 - bull;

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold">Community sentiment</span>
        <span className="text-xs text-[var(--text-muted)]">Today</span>
      </div>
      <div className="mt-3 h-2 rounded-full overflow-hidden flex">
        <div
          className="bg-positive h-full"
          style={{ width: `${bull}%` }}
        />
        <div
          className="bg-negative h-full"
          style={{ width: `${bear}%` }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-xs">
        <span className="text-positive font-semibold tabular-nums">
          ▲ {bull}%
        </span>
        <span className="text-negative font-semibold tabular-nums">
          ▼ {bear}%
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => cast("bull")}
          className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
            vote === "bull"
              ? "bg-positive/15 border border-positive text-positive"
              : "border border-[var(--border)] hover:bg-[var(--bg-muted)] text-[var(--text)]"
          }`}
        >
          ▲ Bullish
        </button>
        <button
          type="button"
          onClick={() => cast("bear")}
          className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
            vote === "bear"
              ? "bg-negative/15 border border-negative text-negative"
              : "border border-[var(--border)] hover:bg-[var(--bg-muted)] text-[var(--text)]"
          }`}
        >
          ▼ Bearish
        </button>
      </div>
      <p className="mt-3 text-[10px] text-[var(--text-muted)]">
        Sentiment values are illustrative for the demo build and stored locally
        on your device.
      </p>
    </div>
  );
}
