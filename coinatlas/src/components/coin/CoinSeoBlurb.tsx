import Link from "next/link";
import type { CoinDetail } from "@/lib/api";
import { formatCompactCurrency, formatCurrency, formatNumber } from "@/lib/format";

type Props = {
  coin: CoinDetail;
};

export default function CoinSeoBlurb({ coin }: Props) {
  const md = coin.market_data;
  const sym = coin.symbol.toUpperCase();
  const price = md.current_price.usd;
  const vol = md.total_volume.usd;
  const cap = md.market_cap.usd;
  const pct24 = md.price_change_percentage_24h_in_currency?.usd ?? 0;
  const rank = md.market_cap_rank ?? coin.market_cap_rank;
  const direction = pct24 >= 0 ? "up" : "down";
  const circ = md.circulating_supply;
  const max = md.max_supply;

  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold">
        {coin.name} Price Live Data
      </h2>
      <p className="text-sm text-[var(--text-muted)] mt-3 leading-relaxed max-w-3xl">
        The live {coin.name} price is{" "}
        <strong className="text-[var(--text)]">{formatCurrency(price)}</strong>{" "}
        with a 24-hour trading volume of{" "}
        <strong className="text-[var(--text)]">
          {formatCompactCurrency(vol)}
        </strong>
        . {sym} is {direction}{" "}
        <strong className="text-[var(--text)]">
          {Math.abs(pct24).toFixed(2)}%
        </strong>{" "}
        in the last 24 hours.{" "}
        {rank
          ? `The current Coin Atlas ranking is #${rank}, with a live market cap of `
          : "It has a live market cap of "}
        <strong className="text-[var(--text)]">
          {formatCompactCurrency(cap)}
        </strong>
        . There are{" "}
        <strong className="text-[var(--text)]">
          {formatNumber(circ)} {sym}
        </strong>{" "}
        in circulation
        {max ? (
          <>
            {" "}
            and a max supply of{" "}
            <strong className="text-[var(--text)]">
              {formatNumber(max)} {sym}
            </strong>
          </>
        ) : (
          " with no hard-capped maximum supply"
        )}
        .
      </p>

      <nav className="mt-4 text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text)]">
          Coin Atlas
        </Link>
        <span className="mx-1">›</span>
        <Link href="/" className="hover:text-[var(--text)]">
          Cryptocurrencies
        </Link>
        <span className="mx-1">›</span>
        <span className="text-[var(--text)] font-medium">{coin.name}</span>
      </nav>
    </section>
  );
}
