import Link from "next/link";

export const metadata = { title: "Careers | Coin Atlas" };

const roles = [
  {
    team: "Engineering",
    title: "Senior Full-Stack Engineer",
    location: "Remote · Worldwide",
  },
  {
    team: "Engineering",
    title: "Data Infrastructure Engineer",
    location: "Remote · EMEA",
  },
  {
    team: "Design",
    title: "Product Designer, Markets",
    location: "Remote · Americas",
  },
  {
    team: "Product",
    title: "Senior Product Manager, API",
    location: "Remote · Worldwide",
  },
  {
    team: "Growth",
    title: "Content Lead, Academy",
    location: "Remote · Worldwide",
  },
];

export default function CareersPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Coin Atlas
        </Link>
        <span className="mx-1">/</span>
        <span>Careers</span>
      </nav>
      <div className="mt-3 flex items-center gap-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Build the future of market data
        </h1>
        <span className="text-[10px] font-bold uppercase tracking-wide bg-brand-500 text-white px-2 py-0.5 rounded-md">
          We&rsquo;re hiring
        </span>
      </div>
      <p className="text-[var(--text-muted)] mt-3 max-w-xl leading-relaxed">
        We&rsquo;re a small, remote-first team obsessed with shipping fast,
        useful tools for crypto traders and builders. If that sounds like your
        kind of company, take a look at our open roles.
      </p>

      <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--bg)] overflow-hidden">
        {roles.map((r, i) => (
          <div
            key={r.title}
            className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-4 ${
              i > 0 ? "border-t border-[var(--border)]" : ""
            } hover:bg-[var(--bg-subtle)] transition-colors`}
          >
            <div>
              <div className="text-xs uppercase tracking-wide text-[var(--text-muted)] font-semibold">
                {r.team}
              </div>
              <div className="font-semibold">{r.title}</div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">
                {r.location}
              </div>
            </div>
            <button className="self-start sm:self-center inline-flex items-center px-4 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--bg-muted)] text-sm font-semibold">
              Apply →
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5 text-sm text-[var(--text-muted)]">
        Demo notice: positions listed above are illustrative. This site is a
        personal project and is not actively recruiting.
      </div>
    </div>
  );
}
