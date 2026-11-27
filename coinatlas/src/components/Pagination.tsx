import Link from "next/link";

type Props = {
  page: number;
  view?: string;
  hasNext?: boolean;
  totalPages?: number;
};

export default function Pagination({ page, view, hasNext = true, totalPages = 20 }: Props) {
  const qp = (p: number) => {
    const params = new URLSearchParams();
    if (p > 1) params.set("page", String(p));
    if (view) params.set("view", view);
    const s = params.toString();
    return s ? `/?${s}` : "/";
  };

  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from({ length: 5 }, (_, i) => start + i).filter(
    (p) => p >= 1 && p <= totalPages
  );

  return (
    <nav
      aria-label="Pagination"
      className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex items-center justify-center gap-1 text-sm"
    >
      <Link
        href={qp(Math.max(1, page - 1))}
        aria-disabled={page <= 1}
        className={`px-3 py-2 rounded-md border border-[var(--border)] hover:bg-[var(--bg-muted)] ${
          page <= 1 ? "pointer-events-none opacity-40" : ""
        }`}
      >
        ← Prev
      </Link>
      {pages.map((p) => (
        <Link
          key={p}
          href={qp(p)}
          className={`px-3 py-2 rounded-md border ${
            p === page
              ? "border-brand-500 bg-brand-500 text-white"
              : "border-[var(--border)] hover:bg-[var(--bg-muted)]"
          }`}
        >
          {p}
        </Link>
      ))}
      <Link
        href={qp(page + 1)}
        aria-disabled={!hasNext}
        className={`px-3 py-2 rounded-md border border-[var(--border)] hover:bg-[var(--bg-muted)] ${
          !hasNext ? "pointer-events-none opacity-40" : ""
        }`}
      >
        Next →
      </Link>
    </nav>
  );
}
