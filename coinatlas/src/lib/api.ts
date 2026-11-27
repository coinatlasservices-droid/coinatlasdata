// Lightweight CoinGecko public API wrapper.
// Docs: https://www.coingecko.com/api/documentation
// All endpoints used here are free / no API key required.
// Optional CG demo key may be set via COINGECKO_API_KEY env var to raise limits.

const BASE = "https://api.coingecko.com/api/v3";
const API_KEY = process.env.COINGECKO_API_KEY;

type FetchOpts = {
  revalidate?: number; // seconds
  tags?: string[];
  // How long (ms) we are willing to serve a previously-cached payload if upstream
  // is currently rate-limited or down. Defaults to 10 minutes.
  staleTtlMs?: number;
  // How long (ms) the in-memory cache itself is considered "fresh enough" to
  // skip the network entirely. Defaults to the same as `revalidate * 1000`.
  freshTtlMs?: number;
};

export class CoinGeckoNotFoundError extends Error {}

// Process-level in-memory cache. Survives within a single Next.js dev/prod
// server process and is used to serve stale-but-recent data when CoinGecko's
// free tier 429s. This is purely a resilience layer on top of Next's own
// fetch cache, not a replacement for it.
type CacheEntry = { value: unknown; freshUntil: number; expiresAt: number };
const memCache: Map<string, CacheEntry> = (() => {
  const g = globalThis as unknown as { __cgMemCache?: Map<string, CacheEntry> };
  if (!g.__cgMemCache) g.__cgMemCache = new Map();
  return g.__cgMemCache;
})();

// Dedupe identical concurrent in-flight requests so a burst of clicks doesn't
// fan out into many parallel CoinGecko calls (which is what causes 429s).
const inflight: Map<string, Promise<unknown>> = (() => {
  const g = globalThis as unknown as {
    __cgInflight?: Map<string, Promise<unknown>>;
  };
  if (!g.__cgInflight) g.__cgInflight = new Map();
  return g.__cgInflight;
})();

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function cgFetch<T>(path: string, opts: FetchOpts = {}): Promise<T> {
  const now = Date.now();
  const cached = memCache.get(path);

  // Fast path: still fresh in process memory — skip the network entirely.
  if (cached && cached.freshUntil > now) {
    return cached.value as T;
  }

  // Dedupe simultaneous requests to the same path.
  const existing = inflight.get(path);
  if (existing) return existing as Promise<T>;

  const promise = doFetch<T>(path, opts).finally(() => {
    inflight.delete(path);
  });
  inflight.set(path, promise);
  return promise;
}

async function doFetch<T>(path: string, opts: FetchOpts): Promise<T> {
  const url = `${BASE}${path}`;
  const revalidate = opts.revalidate ?? 60;
  const staleTtlMs = opts.staleTtlMs ?? 10 * 60 * 1000;
  const freshTtlMs = opts.freshTtlMs ?? revalidate * 1000;
  const cached = memCache.get(path);

  const headers: Record<string, string> = { accept: "application/json" };
  if (API_KEY) headers["x-cg-demo-api-key"] = API_KEY;

  let lastErr: unknown = null;
  const maxAttempts = 4;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const res = await fetch(url, {
        next: { revalidate, tags: opts.tags },
        headers,
      });

      if (res.status === 404) {
        throw new CoinGeckoNotFoundError(`CoinGecko 404 for ${path}`);
      }

      if (res.status === 429 || res.status >= 500) {
        // If we already have stale data, return it immediately rather than
        // making the user wait while we retry.
        if (cached && cached.expiresAt > Date.now()) {
          return cached.value as T;
        }
        const retryAfter = Number(res.headers.get("retry-after"));
        const baseBackoff = 500 * Math.pow(2, attempt); // 500, 1s, 2s, 4s
        const wait = Number.isFinite(retryAfter) && retryAfter > 0
          ? Math.min(retryAfter * 1000, 6000)
          : baseBackoff;
        lastErr = new Error(`CoinGecko ${res.status} for ${path}`);
        if (attempt < maxAttempts - 1) {
          await sleep(wait);
          continue;
        }
        break;
      }

      if (!res.ok) {
        throw new Error(`CoinGecko ${res.status} for ${path}`);
      }

      const json = (await res.json()) as T;
      const t = Date.now();
      memCache.set(path, {
        value: json,
        freshUntil: t + freshTtlMs,
        expiresAt: t + staleTtlMs,
      });
      return json;
    } catch (err) {
      if (err instanceof CoinGeckoNotFoundError) throw err;
      lastErr = err;
      if (attempt < maxAttempts - 1) {
        await sleep(500 * Math.pow(2, attempt));
        continue;
      }
    }
  }

  // Upstream gave up — serve stale if we have anything reasonably fresh.
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value as T;
  }

  throw lastErr instanceof Error
    ? lastErr
    : new Error(`CoinGecko fetch failed for ${path}`);
}

export type GlobalStats = {
  data: {
    active_cryptocurrencies: number;
    markets: number;
    total_market_cap: Record<string, number>;
    total_volume: Record<string, number>;
    market_cap_percentage: Record<string, number>;
    market_cap_change_percentage_24h_usd: number;
    updated_at: number;
  };
};

export async function getGlobal(): Promise<GlobalStats> {
  return cgFetch<GlobalStats>("/global", { revalidate: 60, tags: ["global"] });
}

export type Coin = {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  fully_diluted_valuation: number | null;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  price_change_percentage_1h_in_currency?: number;
  price_change_percentage_24h_in_currency?: number;
  price_change_percentage_7d_in_currency?: number;
  market_cap_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number | null;
  max_supply: number | null;
  ath: number;
  ath_change_percentage: number;
  ath_date: string;
  atl: number;
  atl_change_percentage: number;
  atl_date: string;
  last_updated: string;
  sparkline_in_7d?: { price: number[] };
};

export async function getMarkets(
  page = 1,
  perPage = 50,
  vs_currency = "usd"
): Promise<Coin[]> {
  const params = new URLSearchParams({
    vs_currency,
    order: "market_cap_desc",
    per_page: String(perPage),
    page: String(page),
    sparkline: "true",
    price_change_percentage: "1h,24h,7d",
  });
  return cgFetch<Coin[]>(`/coins/markets?${params}`, {
    revalidate: 60,
    tags: ["markets", `markets-${page}`],
  });
}

export async function getMarketsByCategory(
  category: string,
  page = 1,
  perPage = 100,
  vs_currency = "usd"
): Promise<Coin[]> {
  const params = new URLSearchParams({
    vs_currency,
    category,
    order: "market_cap_desc",
    per_page: String(perPage),
    page: String(page),
    sparkline: "true",
    price_change_percentage: "1h,24h,7d",
  });
  return cgFetch<Coin[]>(`/coins/markets?${params}`, {
    revalidate: 300,
    tags: [`category-${category}`],
  });
}

export type CategoryListItem = {
  id: string;
  name: string;
  market_cap: number;
  market_cap_change_24h: number;
  content: string;
  top_3_coins: string[];
  volume_24h: number;
  updated_at: string;
};

export async function getCategories(): Promise<CategoryListItem[]> {
  return cgFetch<CategoryListItem[]>(`/coins/categories`, {
    revalidate: 600,
    tags: ["categories"],
  });
}

export type Ticker = {
  base: string;
  target: string;
  market: { name: string; identifier: string; has_trading_incentive: boolean };
  last: number;
  volume: number;
  converted_last: { btc: number; eth: number; usd: number };
  converted_volume: { btc: number; eth: number; usd: number };
  trust_score: "green" | "yellow" | "red" | null;
  bid_ask_spread_percentage: number | null;
  timestamp: string;
  last_traded_at: string;
  last_fetch_at: string;
  is_anomaly: boolean;
  is_stale: boolean;
  trade_url: string | null;
  token_info_url: string | null;
  coin_id: string;
  target_coin_id?: string;
};

export type TickersResponse = {
  name: string;
  tickers: Ticker[];
};

export async function getCoinTickers(
  id: string,
  page = 1
): Promise<TickersResponse> {
  const params = new URLSearchParams({
    include_exchange_logo: "true",
    page: String(page),
    order: "volume_desc",
    depth: "false",
  });
  return cgFetch<TickersResponse>(`/coins/${id}/tickers?${params}`, {
    revalidate: 300,
    tags: [`tickers-${id}`],
  });
}

export type MultiCurrencyPrice = Record<string, Record<string, number>>;

const FIAT_CURRENCIES = [
  "usd",
  "eur",
  "gbp",
  "cad",
  "aud",
  "jpy",
  "krw",
  "cny",
  "rub",
  "inr",
  "brl",
  "try",
  "php",
  "pkr",
];

export async function getMultiCurrencyPrice(
  id: string
): Promise<Record<string, number>> {
  const params = new URLSearchParams({
    ids: id,
    vs_currencies: FIAT_CURRENCIES.join(","),
  });
  const data = await cgFetch<MultiCurrencyPrice>(`/simple/price?${params}`, {
    revalidate: 120,
    tags: [`multi-price-${id}`],
  });
  return data[id] ?? {};
}

export type NftListItem = {
  id: string;
  contract_address: string;
  name: string;
  asset_platform_id: string;
  symbol: string;
};

export async function getNftList(): Promise<NftListItem[]> {
  return cgFetch<NftListItem[]>(`/nfts/list?per_page=50&page=1`, {
    revalidate: 600,
    tags: ["nft-list"],
  });
}

export type Trending = {
  coins: {
    item: {
      id: string;
      coin_id: number;
      name: string;
      symbol: string;
      market_cap_rank: number;
      thumb: string;
      small: string;
      large: string;
      slug: string;
      price_btc: number;
      data?: {
        price: number;
        price_change_percentage_24h?: { usd?: number };
        sparkline?: string;
      };
    };
  }[];
};

export async function getTrending(): Promise<Trending> {
  return cgFetch<Trending>("/search/trending", {
    revalidate: 300,
    tags: ["trending"],
  });
}

export type CoinDetail = {
  id: string;
  symbol: string;
  name: string;
  description: { en: string };
  image: { thumb: string; small: string; large: string };
  market_cap_rank: number;
  categories: string[];
  links: {
    homepage: string[];
    blockchain_site: string[];
    official_forum_url: string[];
    twitter_screen_name: string;
    subreddit_url: string;
    repos_url: { github: string[] };
  };
  market_data: {
    current_price: Record<string, number>;
    ath: Record<string, number>;
    ath_change_percentage: Record<string, number>;
    ath_date: Record<string, string>;
    atl: Record<string, number>;
    atl_change_percentage: Record<string, number>;
    atl_date: Record<string, string>;
    high_24h: Record<string, number>;
    low_24h: Record<string, number>;
    market_cap: Record<string, number>;
    market_cap_rank: number;
    fully_diluted_valuation: Record<string, number>;
    total_volume: Record<string, number>;
    circulating_supply: number;
    total_supply: number | null;
    max_supply: number | null;
    price_change_percentage_1h_in_currency: Record<string, number>;
    price_change_percentage_24h_in_currency: Record<string, number>;
    price_change_percentage_7d_in_currency: Record<string, number>;
    price_change_percentage_30d_in_currency: Record<string, number>;
    price_change_percentage_1y_in_currency: Record<string, number>;
  };
};

export async function getCoin(id: string): Promise<CoinDetail> {
  const params = new URLSearchParams({
    localization: "false",
    tickers: "false",
    market_data: "true",
    community_data: "false",
    developer_data: "false",
    sparkline: "false",
  });
  return cgFetch<CoinDetail>(`/coins/${id}?${params}`, {
    revalidate: 300,
    tags: [`coin-${id}`],
    staleTtlMs: 30 * 60 * 1000,
  });
}

export type MarketChart = {
  prices: [number, number][];
  market_caps: [number, number][];
  total_volumes: [number, number][];
};

export async function getCoinChart(
  id: string,
  days: number | "max" = 7,
  vs_currency = "usd"
): Promise<MarketChart> {
  const params = new URLSearchParams({
    vs_currency,
    days: String(days),
  });
  return cgFetch<MarketChart>(`/coins/${id}/market_chart?${params}`, {
    revalidate: 120,
    tags: [`chart-${id}-${days}`],
  });
}

export type FearGreed = {
  value: number;
  classification: string;
  timestamp: number;
};

export async function getFearGreed(): Promise<FearGreed | null> {
  try {
    const res = await fetch("https://api.alternative.me/fng/?limit=1", {
      next: { revalidate: 600, tags: ["fng"] },
      headers: { accept: "application/json" },
    });
    if (!res.ok) return null;
    const j = await res.json();
    const d = j?.data?.[0];
    if (!d) return null;
    return {
      value: Number(d.value),
      classification: d.value_classification,
      timestamp: Number(d.timestamp) * 1000,
    };
  } catch {
    return null;
  }
}
