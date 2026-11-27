import Link from "next/link";

export const metadata = { title: "Get Listed | Coin Atlas" };

export default function GetListedPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Coin Atlas
        </Link>
        <span className="mx-1">/</span>
        <span>Get Listed</span>
      </nav>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3">
        List your project on Coin Atlas
      </h1>
      <p className="text-[var(--text-muted)] mt-3 leading-relaxed">
        Submit your token or exchange for review. We evaluate every submission
        on liquidity, contract integrity, audit status, and team transparency
        before adding it to our index.
      </p>

      <form className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 space-y-4 shadow-card">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Project name" placeholder="e.g. My Token" />
          <Field label="Ticker / Symbol" placeholder="e.g. MTK" />
        </div>
        <Field
          label="Project website"
          placeholder="https://"
          type="url"
        />
        <Field
          label="Contract address"
          placeholder="0x…"
          mono
        />
        <Field
          label="Chain"
          placeholder="Ethereum, Solana, BNB Chain…"
        />
        <Field
          label="Contact email"
          placeholder="founder@example.com"
          type="email"
        />
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            Anything we should know?
          </span>
          <textarea
            rows={4}
            placeholder="Audit reports, market makers, recent milestones…"
            className="mt-1.5 w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] focus:bg-[var(--bg)] focus:border-brand-400 focus:outline-none text-sm"
          />
        </label>
        <button
          type="button"
          className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold transition-colors"
        >
          Submit for review
        </button>
        <div className="text-xs text-[var(--text-muted)] text-center">
          Demo notice: submissions are not actually processed.
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  mono,
}: {
  label: string;
  placeholder: string;
  type?: string;
  mono?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className={`mt-1.5 w-full h-11 px-3 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] focus:bg-[var(--bg)] focus:border-brand-400 focus:outline-none text-sm ${
          mono ? "font-mono" : ""
        }`}
      />
    </label>
  );
}
