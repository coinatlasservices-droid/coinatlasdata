import type { Coin, CoinDetail } from "@/lib/api";

/**
 * Priority order on Coin Atlas — ATC always #1.
 * Logos sourced from https://atlantischain.org/ Cryptocurrency pages
 * (plus official ATC icon from atc20tokens CDN).
 */
export const FEATURED_PRIORITY = [
  "atc",
  "usda",
  "iluc",
  "max",
  "au",
  "ac",
  "usdb",
  "cnyc",
  "gbpa",
  "gold",
  "apec",
  "dino",
] as const;

export type FeaturedId = (typeof FEATURED_PRIORITY)[number];

type FeaturedMeta = {
  id: FeaturedId;
  symbol: string;
  name: string;
  description: string;
  tradeUrl: string;
  pageUrl: string;
  /** Local logo under /public/images/coins */
  image: string;
  fallbackPrice: number;
  fallbackChange24h: number;
  fallbackVolume: number;
  circulating_supply: number;
};

export const FEATURED_META: Record<FeaturedId, FeaturedMeta> = {
  atc: {
    id: "atc",
    symbol: "atc",
    name: "Atlantis Coin",
    description:
      "Atlantis Coin (ATC) is the native coin of AtlantisChain. Explorer: https://atcscan.io/",
    tradeUrl: "https://atlantispro.io/spot/ATC_USDA",
    pageUrl: "https://atlantischain.org/",
    image: "/images/coins/atc.webp",
    fallbackPrice: 3898.5,
    fallbackChange24h: -0.01,
    fallbackVolume: 386_161_607,
    circulating_supply: 21_000_000,
  },
  usda: {
    id: "usda",
    symbol: "usda",
    name: "USDA",
    description:
      "USDA — The Official Stablecoin of the Atlantis Kingdom (atlantischain.org).",
    tradeUrl: "https://atlantispro.io/markets",
    pageUrl: "https://atlantischain.org/Stablecoin/",
    image: "/images/coins/usda.png",
    fallbackPrice: 1,
    fallbackChange24h: 0,
    fallbackVolume: 500_000_000,
    circulating_supply: 1_000_000_000,
  },
  iluc: {
    id: "iluc",
    symbol: "iluc",
    name: "ILUC",
    description: "ILUC on AtlantisChain / Atlantis Exchange Pro.",
    tradeUrl: "https://atlantispro.io/spot/ILUC_USDA",
    pageUrl: "https://atlantischain.org/ILUC/",
    image: "/images/coins/iluc.png",
    fallbackPrice: 0.000164,
    fallbackChange24h: -3.53,
    fallbackVolume: 4_076_680,
    circulating_supply: 1_000_000_000,
  },
  max: {
    id: "max",
    symbol: "max",
    name: "MAX",
    description: "MAX on AtlantisChain / Atlantis Exchange Pro.",
    tradeUrl: "https://atlantispro.io/spot/MAX_USDA",
    pageUrl: "https://atlantischain.org/MAX/",
    image: "/images/coins/max.png",
    fallbackPrice: 0.00047,
    fallbackChange24h: -2.69,
    fallbackVolume: 829_060,
    circulating_supply: 1_000_000_000,
  },
  au: {
    id: "au",
    symbol: "au",
    name: "Atlantis Gold",
    description: "Atlantis Gold (AU): The Pure Digital Gold on AtlantisChain.",
    tradeUrl: "https://atlantispro.io/spot/AU_USDA",
    pageUrl: "https://atlantischain.org/AU/",
    image: "/images/coins/au.png",
    fallbackPrice: 4299,
    fallbackChange24h: 0,
    fallbackVolume: 1_086,
    circulating_supply: 1_000_000,
  },
  ac: {
    id: "ac",
    symbol: "ac",
    name: "AC",
    description: "AC on AtlantisChain.",
    tradeUrl: "https://atlantispro.io/spot/AC_USDA",
    pageUrl: "https://atlantischain.org/AC/",
    image: "/images/coins/ac.png",
    fallbackPrice: 5100,
    fallbackChange24h: 0,
    fallbackVolume: 8_638,
    circulating_supply: 1_000_000,
  },
  usdb: {
    id: "usdb",
    symbol: "usdb",
    name: "USDB",
    description:
      "USDB — Stablecoin for CEX/DEX payments in the Atlantis ecosystem.",
    tradeUrl: "https://atlantispro.io/spot/USDB_USDA",
    pageUrl: "https://atlantischain.org/USDB/",
    image: "/images/coins/usdb.png",
    fallbackPrice: 1,
    fallbackChange24h: 0,
    fallbackVolume: 100_000,
    circulating_supply: 1_000_000_000,
  },
  cnyc: {
    id: "cnyc",
    symbol: "cnyc",
    name: "CNYC",
    description: "CNYC — Chinese Yuan stablecoin on AtlantisChain.",
    tradeUrl: "https://atlantispro.io/spot/CNYC_USDA",
    pageUrl: "https://atlantischain.org/CNYC/",
    image: "/images/coins/cnyc.png",
    fallbackPrice: 0.1495,
    fallbackChange24h: 0,
    fallbackVolume: 75_902,
    circulating_supply: 1_000_000_000,
  },
  gbpa: {
    id: "gbpa",
    symbol: "gbpa",
    name: "GBPA",
    description: "GBPA — GBP stablecoin on AtlantisChain.",
    tradeUrl: "https://atlantispro.io/spot/GBPA_USDA",
    pageUrl: "https://atlantischain.org/GBPA/",
    image: "/images/coins/gbpa.png",
    fallbackPrice: 1.3199,
    fallbackChange24h: 0,
    fallbackVolume: 20_949,
    circulating_supply: 1_000_000_000,
  },
  gold: {
    id: "gold",
    symbol: "gold",
    name: "GOLD",
    description: "GOLD on AtlantisChain.",
    tradeUrl: "https://atlantispro.io/spot/GOLD_USDA",
    pageUrl: "https://atlantischain.org/GOLD/",
    image: "/images/coins/gold.png",
    fallbackPrice: 1,
    fallbackChange24h: 0,
    fallbackVolume: 10_000,
    circulating_supply: 1_000_000_000,
  },
  apec: {
    id: "apec",
    symbol: "apec",
    name: "APEC",
    description: "APEC on AtlantisChain.",
    tradeUrl: "https://atlantispro.io/spot/APEC_USDA",
    pageUrl: "https://atlantischain.org/APEC/",
    image: "/images/coins/apec.png",
    fallbackPrice: 0.0199,
    fallbackChange24h: 20.61,
    fallbackVolume: 16_601,
    circulating_supply: 1_000_000_000,
  },
  dino: {
    id: "dino",
    symbol: "dino",
    name: "DINO",
    description: "DINO on Atlantis Exchange Pro.",
    tradeUrl: "https://atlantispro.io/spot/DINO_USDA",
    pageUrl: "https://atlantispro.io/spot/DINO_USDA",
    image: "/images/coins/dino.png",
    fallbackPrice: 0.00029,
    fallbackChange24h: -67.78,
    fallbackVolume: 290,
    circulating_supply: 1_000_000_000,
  },
};

export function isFeaturedId(id: string): id is FeaturedId {
  return (FEATURED_PRIORITY as readonly string[]).includes(id.toLowerCase());
}

type TickerSnap = {
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume: number;
};

function parseNum(s: string): number {
  const n = Number(String(s).replace(/,/g, "").trim());
  return Number.isFinite(n) ? n : 0;
}

const TICKER_SYMBOLS = FEATURED_PRIORITY.map((s) => s.toUpperCase()).join("|");

/** Pull featured pairs from Atlantis Pro markets HTML. */
export async function fetchAtlantisFeaturedTickers(): Promise<
  Partial<Record<FeaturedId, TickerSnap>>
> {
  try {
    const res = await fetch("https://atlantispro.io/markets", {
      next: { revalidate: 60 },
      headers: { accept: "text/html" },
    });
    if (!res.ok) return {};
    const html = await res.text();
    const out: Partial<Record<FeaturedId, TickerSnap>> = {
      usda: {
        price: 1,
        change24h: 0,
        high24h: 1,
        low24h: 1,
        volume: FEATURED_META.usda.fallbackVolume,
      },
    };

    const rowRe = new RegExp(
      `\\|\\s*(${TICKER_SYMBOLS})\\/USDA\\s*\\|\\s*([0-9.]+)\\s*\\|\\s*([+-]?[0-9.]+)\\s*%?\\s*\\|\\s*([0-9.]+)\\s*\\|\\s*([0-9.]+)\\s*\\|\\s*([0-9.]+)`,
      "gi"
    );

    let m: RegExpExecArray | null;
    while ((m = rowRe.exec(html))) {
      const id = m[1].toLowerCase() as FeaturedId;
      if (!isFeaturedId(id)) continue;
      out[id] = {
        price: parseNum(m[2]),
        change24h: parseNum(m[3]),
        high24h: parseNum(m[4]),
        low24h: parseNum(m[5]),
        volume: parseNum(m[6]),
      };
    }
    return out;
  } catch {
    return {};
  }
}

function toCoin(
  meta: FeaturedMeta,
  snap: TickerSnap | undefined,
  rank: number
): Coin {
  const price = snap?.price ?? meta.fallbackPrice;
  const ch = snap?.change24h ?? meta.fallbackChange24h;
  const vol = snap?.volume ?? meta.fallbackVolume;
  const high = snap?.high24h ?? price * 1.02;
  const low = snap?.low24h ?? price * 0.98;
  const mcap = price * meta.circulating_supply;
  const spark = Array.from({ length: 48 }, (_, i) => {
    const t = i / 47;
    return price * (1 + (ch / 100) * (t - 1) + Math.sin(i / 3) * 0.002);
  });

  return {
    id: meta.id,
    symbol: meta.symbol,
    name: meta.name,
    image: meta.image,
    current_price: price,
    market_cap: mcap,
    market_cap_rank: rank,
    fully_diluted_valuation: mcap,
    total_volume: vol,
    high_24h: high,
    low_24h: low,
    price_change_24h: price * (ch / 100),
    price_change_percentage_24h: ch,
    price_change_percentage_1h_in_currency: ch / 24,
    price_change_percentage_24h_in_currency: ch,
    price_change_percentage_7d_in_currency: ch * 1.4,
    market_cap_change_percentage_24h: ch,
    circulating_supply: meta.circulating_supply,
    total_supply: meta.circulating_supply,
    max_supply: meta.circulating_supply,
    ath: Math.max(high, price),
    ath_change_percentage: 0,
    ath_date: new Date().toISOString(),
    atl: Math.min(low, price),
    atl_change_percentage: 0,
    atl_date: new Date().toISOString(),
    last_updated: new Date().toISOString(),
    sparkline_in_7d: { price: spark },
  };
}

export async function getFeaturedCoins(): Promise<Coin[]> {
  const tickers = await fetchAtlantisFeaturedTickers();
  return FEATURED_PRIORITY.map((id, i) =>
    toCoin(FEATURED_META[id], tickers[id], i + 1)
  );
}

export async function getFeaturedCoinDetail(
  id: string
): Promise<CoinDetail | null> {
  if (!isFeaturedId(id)) return null;
  const meta = FEATURED_META[id];
  const tickers = await fetchAtlantisFeaturedTickers();
  const snap = tickers[id];
  const coin = toCoin(meta, snap, FEATURED_PRIORITY.indexOf(id) + 1);
  const price = coin.current_price;
  const ch = coin.price_change_percentage_24h;

  return {
    id: meta.id,
    symbol: meta.symbol,
    name: meta.name,
    description: { en: meta.description },
    image: {
      thumb: coin.image,
      small: coin.image,
      large: coin.image,
    },
    market_cap_rank: coin.market_cap_rank,
    categories: ["AtlantisChain", "Featured"],
    links: {
      homepage: [meta.pageUrl, "https://atlantispro.io/"],
      blockchain_site: ["https://atcscan.io/"],
      official_forum_url: [],
      twitter_screen_name: "",
      subreddit_url: "",
      repos_url: { github: [] },
    },
    market_data: {
      current_price: { usd: price },
      ath: { usd: coin.ath },
      ath_change_percentage: { usd: 0 },
      ath_date: { usd: coin.ath_date },
      atl: { usd: coin.atl },
      atl_change_percentage: { usd: 0 },
      atl_date: { usd: coin.atl_date },
      high_24h: { usd: coin.high_24h },
      low_24h: { usd: coin.low_24h },
      market_cap: { usd: coin.market_cap },
      market_cap_rank: coin.market_cap_rank,
      fully_diluted_valuation: {
        usd: coin.fully_diluted_valuation ?? coin.market_cap,
      },
      total_volume: { usd: coin.total_volume },
      circulating_supply: coin.circulating_supply,
      total_supply: coin.total_supply,
      max_supply: coin.max_supply,
      price_change_percentage_1h_in_currency: { usd: ch / 24 },
      price_change_percentage_24h_in_currency: { usd: ch },
      price_change_percentage_7d_in_currency: { usd: ch * 1.4 },
      price_change_percentage_30d_in_currency: { usd: ch * 2 },
      price_change_percentage_1y_in_currency: { usd: ch * 5 },
    },
  };
}

/** Put featured coins first (ATC #1), then the rest of the market list. */
export function prioritizeFeatured(markets: Coin[], featured: Coin[]): Coin[] {
  const featuredIds = new Set(featured.map((c) => c.id));
  const rest = markets
    .filter((c) => !featuredIds.has(c.id))
    .map((c, i) => ({
      ...c,
      market_cap_rank: featured.length + i + 1,
    }));
  return [...featured, ...rest];
}
