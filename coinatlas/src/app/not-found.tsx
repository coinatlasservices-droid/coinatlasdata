import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="text-6xl font-bold text-brand-500 mb-2">404</div>
      <h1 className="text-xl font-semibold mb-2">Page not found</h1>
      <p className="text-[var(--text-muted)] mb-6">
        We couldn't find what you were looking for.
      </p>
      <Link
        href="/"
        className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-500 text-white font-medium hover:bg-brand-600 transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
