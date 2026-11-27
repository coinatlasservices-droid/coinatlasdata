import { FEATURED_META, isFeaturedId } from "@/lib/featuredCoins";

const ATLANTIS_HOME = "https://atlantispro.io/";

/**
 * CoinGecko id / symbol quirks → Atlantis Pro spot base ticker.
 * Most pairs on Atlantis are BASE/USDA, e.g. BTC_USDA, ATC_USDA.
 */
const SYMBOL_OVERRIDES: Record<string, string> = {
  bitcoin: "BTC",
  ethereum: "ETH",
  binancecoin: "BNB",
  "avalanche-2": "AVAX",
  "matic-network": "MATIC",
  dogecoin: "DOGE",
  "shiba-inu": "SHIB",
  ripple: "XRP",
  cardano: "ADA",
  solana: "SOL",
  tron: "TRX",
  chainlink: "LINK",
  polkadot: "DOT",
  "usd-coin": "USDC",
  tether: "USDT",
};

/** Build the Atlantis Exchange Pro buy/trade URL for a coin. */
export function getAtlantisBuyUrl(opts: {
  id?: string | null;
  symbol?: string | null;
}): string {
  const id = (opts.id ?? "").toLowerCase().trim();
  if (id && isFeaturedId(id)) {
    return FEATURED_META[id].tradeUrl;
  }

  const override = id ? SYMBOL_OVERRIDES[id] : undefined;
  const raw = (override ?? opts.symbol ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!raw) return ATLANTIS_HOME;
  if (raw === "USDA") return `${ATLANTIS_HOME}markets`;
  return `${ATLANTIS_HOME}spot/${raw}_USDA`;
}

export { ATLANTIS_HOME };
