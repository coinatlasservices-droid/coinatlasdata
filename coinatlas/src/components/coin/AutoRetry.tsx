"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Props = {
  /** Seconds before the first refresh attempt. */
  initialDelay?: number;
  /** Maximum auto-retries before stopping. */
  maxAttempts?: number;
};

export default function AutoRetry({
  initialDelay = 4,
  maxAttempts = 4,
}: Props) {
  const router = useRouter();
  const [remaining, setRemaining] = useState(initialDelay);
  const [attempt, setAttempt] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (attempt >= maxAttempts) {
      setDone(true);
      return;
    }
    if (remaining <= 0) {
      setAttempt((a) => a + 1);
      router.refresh();
      // Exponential-ish backoff between auto-retries.
      setRemaining(initialDelay * Math.pow(1.5, attempt + 1));
      return;
    }
    const t = setTimeout(() => setRemaining((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [remaining, attempt, done, initialDelay, maxAttempts, router]);

  if (done) {
    return (
      <div className="text-xs text-[var(--text-muted)]">
        Still unavailable. Please use the Retry button above.
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
      <svg
        className="animate-spin"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="3"
          strokeOpacity="0.3"
        />
        <path
          d="M21 12a9 9 0 0 0-9-9"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      Auto-retrying in {Math.ceil(remaining)}s (attempt {attempt + 1}/
      {maxAttempts})…
    </div>
  );
}
