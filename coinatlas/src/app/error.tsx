"use client";

import Link from "next/link";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <h1 className="text-xl font-semibold mb-2">Something went wrong</h1>
      <p className="text-[var(--text-muted)] mb-6 max-w-md mx-auto">
        {error.message ||
          "The CoinGecko API may be temporarily rate-limited. Try again in a moment."}
      </p>
      <div className="flex justify-center gap-2">
        <button
          onClick={reset}
          className="px-4 py-2 rounded-lg bg-brand-500 text-white font-medium hover:bg-brand-600"
        >
          Try again
        </button>
        <Link
          href="/"
          className="px-4 py-2 rounded-lg border border-[var(--border)] font-medium hover:bg-[var(--bg-muted)]"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
