import { getMultiCurrencyPrice } from "@/lib/api";

type Props = {
  id: string;
  symbol: string;
};

type Row = {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  digits?: number;
};

const ROWS: Row[] = [
  { code: "eur", name: "Euro", symbol: "€", flag: "🇪🇺" },
  { code: "gbp", name: "Pound Sterling", symbol: "£", flag: "🇬🇧" },
  { code: "cad", name: "Canadian Dollar", symbol: "$", flag: "🇨🇦" },
  { code: "aud", name: "Australian Dollar", symbol: "$", flag: "🇦🇺" },
  { code: "jpy", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵", digits: 0 },
  { code: "krw", name: "South Korean Won", symbol: "₩", flag: "🇰🇷", digits: 0 },
  { code: "cny", name: "Chinese Yuan", symbol: "¥", flag: "🇨🇳" },
  { code: "rub", name: "Russian Ruble", symbol: "₽", flag: "🇷🇺", digits: 0 },
  { code: "inr", name: "Indian Rupee", symbol: "₹", flag: "🇮🇳" },
  { code: "brl", name: "Brazilian Real", symbol: "R$", flag: "🇧🇷" },
  { code: "try", name: "Turkish Lira", symbol: "₺", flag: "🇹🇷" },
  { code: "php", name: "Philippine Peso", symbol: "₱", flag: "🇵🇭" },
  { code: "pkr", name: "Pakistani Rupee", symbol: "₨", flag: "🇵🇰", digits: 0 },
];

export default async function GlobalFiatPrices({ id, symbol }: Props) {
  let prices: Record<string, number> = {};
  try {
    prices = await getMultiCurrencyPrice(id);
  } catch {
    return null;
  }

  const usd = prices.usd;
  if (!usd) return null;

  const sym = symbol.toUpperCase();

  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold">
        Global {sym} Prices
      </h2>
      <p className="text-sm text-[var(--text-muted)] mt-1">
        Live {sym} price expressed in major world currencies.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {ROWS.filter((r) => typeof prices[r.code] === "number").map((r) => {
          const v = prices[r.code]!;
          const digits = r.digits ?? 2;
          const formatted = new Intl.NumberFormat("en-US", {
            minimumFractionDigits: digits,
            maximumFractionDigits: digits,
          }).format(v);
          return (
            <div
              key={r.code}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--bg-subtle)] px-3 py-1.5 text-sm transition-colors"
            >
              <span className="text-base leading-none">{r.flag}</span>
              <span className="font-semibold">
                {sym}/{r.code.toUpperCase()}
              </span>
              <span className="text-[var(--text-muted)]">{r.name}</span>
              <span className="text-[var(--text-muted)]">|</span>
              <span className="font-semibold tabular-nums">
                {r.symbol}
                {formatted}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
