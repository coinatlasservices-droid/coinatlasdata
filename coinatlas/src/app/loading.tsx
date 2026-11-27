export default function Loading() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton h-24 rounded-xl" />
        ))}
      </div>
      <div className="flex gap-3 mt-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton h-8 w-24 rounded-md" />
        ))}
      </div>
      <div className="rounded-xl border border-[var(--border)] overflow-hidden mt-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-4 py-4 border-b border-[var(--border)] last:border-b-0"
          >
            <div className="skeleton h-4 w-4 rounded-full" />
            <div className="skeleton h-4 w-6" />
            <div className="skeleton h-7 w-7 rounded-full" />
            <div className="skeleton h-4 w-28" />
            <div className="flex-1" />
            <div className="skeleton h-4 w-16" />
            <div className="skeleton h-4 w-12" />
            <div className="skeleton h-4 w-20" />
            <div className="skeleton h-8 w-28" />
          </div>
        ))}
      </div>
    </div>
  );
}
