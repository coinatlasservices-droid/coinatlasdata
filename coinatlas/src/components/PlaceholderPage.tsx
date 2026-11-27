import Link from "next/link";

type Props = {
  title: string;
  kicker?: string;
  description?: string;
  comingSoon?: boolean;
};

export default function PlaceholderPage({
  title,
  kicker,
  description,
  comingSoon = true,
}: Props) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Coin Atlas
        </Link>
        <span className="mx-1">/</span>
        <span>{title}</span>
      </nav>
      <div className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-10 shadow-card">
        {kicker && (
          <div className="text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-300">
            {kicker}
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
          {title}
        </h1>
        {description && (
          <p className="text-[var(--text-muted)] mt-3 max-w-xl leading-relaxed">
            {description}
          </p>
        )}
        {comingSoon && (
          <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-muted)] text-xs font-medium text-[var(--text-muted)]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
            Coming soon — this page is a placeholder in the demo build.
          </div>
        )}
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold"
          >
            Back to markets
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center px-4 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--bg-muted)] text-sm font-semibold"
          >
            About Coin Atlas
          </Link>
        </div>
      </div>
    </div>
  );
}
