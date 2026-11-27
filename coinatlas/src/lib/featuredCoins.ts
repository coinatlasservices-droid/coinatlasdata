import type { Coin, CoinDetail } from "@/lib/api";

/** Priority order on Coin Atlas — ATC always #1. */
export const FEATURED_PRIORITY = ["atc", "usda", "iluc", "max"] as const;
export type FeaturedId = (typeof FEATURED_PRIORITY)[number];

type FeaturedMeta = {
  id: FeaturedId;
  symbol: string;
  name: string;
  description: string;
  tradeUrl: string;
  /** Fallback when Atlantis markets scrape is unavailable */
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
      "Atlantis Coin (ATC) is the native coin of AtlantisChain, powering the Atlantis Exchange Pro ecosystem.",
    tradeUrl: "https://atlantispro.io/spot/ATC_USDA",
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
      "USDA is the primary USD-pegged quote currency on Atlantis Exchange Pro.",
    tradeUrl: "https://atlantispro.io/markets",
    fallbackPrice: 1,
    fallbackChange24h: 0,
    fallbackVolume: 500_000_000,
    circulating_supply: 1_000_000_000,
  },
  iluc: {
    id: "iluc",
    symbol: "iluc",
    name: "ILUC",
    description:
      "ILUC is a digital asset listed on Atlantis Exchange Pro against USDA.",
    tradeUrl: "https://atlantispro.io/spot/ILUC_USDA",
    fallbackPrice: 0.000164,
    fallbackChange24h: -3.53,
    fallbackVolume: 4_076_680,
    circulating_supply: 1_000_000_000,
  },
  max: {
    id: "max",
    symbol: "max",
    name: "MAX",
    description:
      "MAX is a digital asset listed on Atlantis Exchange Pro against USDA.",
    tradeUrl: "https://atlantispro.io/spot/MAX_USDA",
    fallbackPrice: 0.00047,
    fallbackChange24h: -2.69,
    fallbackVolume: 829_060,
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

/** Pull ATC/USDA, ILUC/USDA, MAX/USDA (and USDA≈1) from Atlantis Pro markets HTML. */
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

    const rowRe =
      /\|\s*(ATC|ILUC|MAX)\/USDA\s*\|\s*([0-9.]+)\s*\|\s*([+-]?[0-9.]+)\s*%?\s*\|\s*([0-9.]+)\s*\|\s*([0-9.]+)\s*\|\s*([0-9.]+)/gi;

    let m: RegExpExecArray | null;
    while ((m = rowRe.exec(html))) {
      const id = m[1].toLowerCase() as FeaturedId;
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

function letterAvatar(symbol: string): string {
  const letter = symbol.slice(0, 1).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="#0d9488"/><text x="32" y="38" text-anchor="middle" font-family="system-ui,sans-serif" font-size="28" font-weight="700" fill="#fff">${letter}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function toCoin(meta: FeaturedMeta, snap: TickerSnap | undefined, rank: number): Coin {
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
    image: letterAvatar(meta.symbol),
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
    categories: ["Atlantis Exchange Pro", "Featured"],
    links: {
      homepage: ["https://atlantispro.io/"],
      blockchain_site: [],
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
      fully_diluted_valuation: { usd: coin.fully_diluted_valuation ?? coin.market_cap },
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
