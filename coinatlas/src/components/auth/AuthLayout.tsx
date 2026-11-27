import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
};

const features = [
  {
    title: "Track 10,000+ assets",
    desc: "Real-time prices across CEX & on-chain markets.",
  },
  {
    title: "Custom price alerts",
    desc: "Get notified the moment a target hits.",
  },
  {
    title: "Cross-device watchlist",
    desc: "Your shortlist follows you, everywhere.",
  },
];

export default function AuthLayout({
  eyebrow,
  title,
  subtitle,
  children,
}: Props) {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex">
      <aside className="hidden lg:flex relative flex-col justify-between w-[44%] xl:w-[42%] px-12 py-12 overflow-hidden text-white">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(120% 80% at 10% 0%, #d8b06a 0%, #b88a3f 38%, #7d5a2d 70%, #3f2d18 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full opacity-30 blur-3xl"
          style={{ background: "rgba(255, 224, 158, 0.55)" }}
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -right-24 w-[480px] h-[480px] rounded-full opacity-25 blur-3xl"
          style={{ background: "rgba(255, 196, 110, 0.5)" }}
        />

        <Link href="/" className="inline-flex items-center gap-2" aria-label="Coin Atlas home">
          <Image
            src="/logo.png"
            alt="Coin Atlas"
            width={260}
            height={104}
            priority
            className="h-16 w-auto object-contain"
            style={{ filter: "brightness(0) invert(1) opacity(.96)" }}
          />
        </Link>

        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">
            {eyebrow}
          </div>
          <h2 className="mt-3 text-3xl xl:text-4xl font-bold leading-tight max-w-md">
            One home for every coin, chart, and chain.
          </h2>
          <p className="mt-3 text-white/85 max-w-md leading-relaxed">
            Coin Atlas is your professional dashboard for global crypto
            markets — used by traders, builders, and analysts across 90+ countries.
          </p>

          <ul className="mt-7 space-y-4 max-w-md">
            {features.map((f) => (
              <li key={f.title} className="flex items-start gap-3">
                <span
                  className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20"
                  aria-hidden
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12l4 4 10-10"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <div className="font-semibold">{f.title}</div>
                  <div className="text-sm text-white/80">{f.desc}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <div className="flex -space-x-2">
            {["#fcd9a1", "#f6c170", "#e5a955", "#cf8e3a"].map((c) => (
              <span
                key={c}
                className="w-7 h-7 rounded-full border-2 border-white/40"
                style={{ background: c }}
                aria-hidden
              />
            ))}
          </div>
          <span className="text-white/90">
            Joined by <strong>2.4M+</strong> crypto enthusiasts
          </span>
        </div>
      </aside>

      <main className="flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-10">
          <div className="w-full max-w-md">
            <div className="lg:hidden mb-6 flex justify-center">
              <Image
                src="/logo.png"
                alt="Coin Atlas"
                width={220}
                height={88}
                className="h-14 w-auto object-contain"
                style={{ filter: "contrast(1.15) saturate(1.18)" }}
              />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {title}
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-2">{subtitle}</p>

            <div className="mt-6">{children}</div>
          </div>
        </div>

        <footer className="px-4 sm:px-8 pb-6 text-center text-[11px] text-[var(--text-muted)]">
          By continuing, you agree to our{" "}
          <Link href="/terms" className="underline hover:text-[var(--text)]">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-[var(--text)]">
            Privacy Policy
          </Link>
          .
        </footer>
      </main>
    </div>
  );
}
