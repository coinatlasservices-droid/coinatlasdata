import type { CoinDetail, Ticker } from "@/lib/api";
import {
  formatCompactCurrency,
  formatCurrency,
  formatDate,
  formatNumber,
} from "@/lib/format";

type Props = {
  coin: CoinDetail;
  tickers?: Ticker[];
};

export default function CoinFAQ({ coin, tickers = [] }: Props) {
  const md = coin.market_data;
  const sym = coin.symbol.toUpperCase();
  const name = coin.name;
  const price = md.current_price.usd;
  const cap = md.market_cap.usd;
  const rank = md.market_cap_rank ?? coin.market_cap_rank;
  const ath = md.ath.usd;
  const athDate = formatDate(md.ath_date.usd);
  const atl = md.atl.usd;
  const atlDate = formatDate(md.atl_date.usd);
  const circ = md.circulating_supply;
  const max = md.max_supply;

  const topExchanges = Array.from(
    new Set(
      tickers
        .filter((t) => !t.is_anomaly && !t.is_stale)
        .map((t) => t.market.name)
    )
  ).slice(0, 5);

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: `How much is ${name} (${sym}) worth today?`,
      a: (
        <>
          The live price of {name} is{" "}
          <strong>{formatCurrency(price)}</strong> per {sym}. Prices on Coin
          Atlas update in real time as new trades are reported.
        </>
      ),
    },
    {
      q: `What is the market cap of ${name}?`,
      a: (
        <>
          {name}&rsquo;s current market capitalization is{" "}
          <strong>{formatCompactCurrency(cap)}</strong>, which places it at
          rank {rank ? `#${rank}` : "—"} by total market value.
        </>
      ),
    },
    {
      q: `How many ${sym} are in circulation?`,
      a: (
        <>
          There are <strong>{formatNumber(circ)} {sym}</strong> currently in
          circulation.{" "}
          {max ? (
            <>
              The maximum supply is capped at{" "}
              <strong>{formatNumber(max)} {sym}</strong>, meaning approximately{" "}
              <strong>
                {Math.round((circ / max) * 100)}%
              </strong>{" "}
              of the total supply is already issued.
            </>
          ) : (
            <>{name} does not have a hard-capped maximum supply.</>
          )}
        </>
      ),
    },
    {
      q: `What was ${name}&rsquo;s all-time high?`,
      a: (
        <>
          {name} reached an all-time high of{" "}
          <strong>{formatCurrency(ath)}</strong> on{" "}
          <strong>{athDate}</strong>. From there it has moved{" "}
          {md.ath_change_percentage.usd >= 0 ? "up" : "down"}{" "}
          <strong>{md.ath_change_percentage.usd.toFixed(1)}%</strong>.
        </>
      ),
    },
    {
      q: `What was ${name}&rsquo;s all-time low?`,
      a: (
        <>
          {name}&rsquo;s recorded all-time low is{" "}
          <strong>{formatCurrency(atl)}</strong> from{" "}
          <strong>{atlDate}</strong>.
        </>
      ),
    },
    {
      q: `Where can you buy ${sym}?`,
      a:
        topExchanges.length > 0 ? (
          <>
            {sym} is most actively traded on{" "}
            <strong>{topExchanges.join(", ")}</strong>. See the Markets tab on
            this page for the full list of supported exchanges and pairs.
          </>
        ) : (
          <>
            See the Markets tab on this page for the full list of supported
            exchanges and pairs.
          </>
        ),
    },
    {
      q: `Is ${name} a good investment?`,
      a: (
        <>
          Coin Atlas does not provide investment advice. Crypto assets are
          volatile and may lose value rapidly. Always evaluate fundamentals,
          liquidity, regulatory environment, and your own risk tolerance before
          investing.
        </>
      ),
    },
  ];

  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold">
        {name} FAQ
      </h2>
      <p className="text-sm text-[var(--text-muted)] mt-1">
        Quick answers based on live market data.
      </p>
      <div className="mt-4 divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--bg)] overflow-hidden">
        {faqs.map((f, i) => (
          <details key={i} className="group">
            <summary className="cursor-pointer list-none flex items-start justify-between gap-4 px-5 py-4 hover:bg-[var(--bg-subtle)] transition-colors">
              <span className="font-semibold">{f.q.replace(/&rsquo;/g, "\u2019")}</span>
              <span className="text-[var(--text-muted)] group-open:rotate-180 transition-transform shrink-0 mt-1">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </summary>
            <div className="px-5 pb-5 text-sm text-[var(--text-muted)] leading-relaxed">
              {f.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
