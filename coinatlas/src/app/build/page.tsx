import Link from "next/link";

const sections = [
  {
    title: "Atlas API",
    desc: "Market data, on-chain analytics, and historical snapshots over HTTPS.",
    href: "/api",
  },
  {
    title: "Get Listed",
    desc: "Submit your project for review and join the Coin Atlas universe.",
    href: "/get-listed",
  },
  {
    title: "Atlas Labs",
    desc: "Research, experiments, and open-source tooling from the Atlas team.",
    href: "/labs",
  },
  {
    title: "Advertise",
    desc: "Reach millions of crypto-native users across the Atlas surface.",
    href: "/advertise",
  },
];

export const metadata = { title: "Build with Coin Atlas" };

export default function BuildPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-300">
        Build
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
        Power your product with Coin Atlas
      </h1>
      <p className="text-[var(--text-muted)] mt-3 max-w-2xl">
        APIs, listings, and partnerships for builders, projects, and creators.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
        {sections.map((s) => (
          <Link
            key={s.title}
            href={s.href}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-card hover:border-brand-300 transition-colors"
          >
            <div className="font-bold text-lg">{s.title}</div>
            <p className="text-sm text-[var(--text-muted)] mt-2">{s.desc}</p>
            <div className="mt-4 inline-flex items-center text-brand-500 text-sm font-semibold">
              Learn more →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
