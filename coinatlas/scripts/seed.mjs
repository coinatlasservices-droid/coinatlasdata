import { config } from "dotenv";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { MongoClient } from "mongodb";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

config({ path: resolve(root, ".env.local") });
config({ path: resolve(root, ".env") });

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Missing MONGODB_URI in .env.local");
  process.exit(1);
}

const now = new Date();

const coins = [
  {
    id: "atc",
    symbol: "atc",
    name: "Atlantis Coin",
    rank: 1,
    price_usd: 3898.5,
    market_cap: 3898.5 * 21_000_000,
    volume_24h: 386_161_607,
    change_1h: 0,
    change_24h: -0.01,
    change_7d: -0.01,
    circulating_supply: 21_000_000,
    category: "layer-1",
    featured: true,
    exchange: "Atlantis Exchange Pro",
    trade_url: "https://atlantispro.io/spot/ATC_USDA",
    image: "/images/coins/atc.webp",
  },
  {
    id: "usda",
    symbol: "usda",
    name: "USDA",
    rank: 2,
    price_usd: 1,
    market_cap: 1_000_000_000,
    volume_24h: 500_000_000,
    change_1h: 0,
    change_24h: 0,
    change_7d: 0,
    circulating_supply: 1_000_000_000,
    category: "stablecoin",
    featured: true,
    exchange: "Atlantis Exchange Pro",
    trade_url: "https://atlantispro.io/markets",
    image: "/images/coins/usda.svg",
  },
  {
    id: "iluc",
    symbol: "iluc",
    name: "ILUC",
    rank: 3,
    price_usd: 0.000164,
    market_cap: 0.000164 * 1_000_000_000,
    volume_24h: 4_076_680,
    change_1h: 0,
    change_24h: -3.53,
    change_7d: -3.53,
    circulating_supply: 1_000_000_000,
    category: "meme",
    featured: true,
    exchange: "Atlantis Exchange Pro",
    trade_url: "https://atlantispro.io/spot/ILUC_USDA",
    image: "/images/coins/iluc.svg",
  },
  {
    id: "max",
    symbol: "max",
    name: "MAX",
    rank: 4,
    price_usd: 0.00047,
    market_cap: 0.00047 * 1_000_000_000,
    volume_24h: 829_060,
    change_1h: 0,
    change_24h: -2.69,
    change_7d: -2.69,
    circulating_supply: 1_000_000_000,
    category: "meme",
    featured: true,
    exchange: "Atlantis Exchange Pro",
    trade_url: "https://atlantispro.io/spot/MAX_USDA",
    image: "/images/coins/max.svg",
  },
  {
    id: "bitcoin",
    symbol: "btc",
    name: "Bitcoin",
    rank: 5,
    price_usd: 97500.12,
    market_cap: 1_920_000_000_000,
    volume_24h: 48_500_000_000,
    change_1h: 0.12,
    change_24h: 1.84,
    change_7d: 4.21,
    circulating_supply: 19_780_000,
    category: "layer-1",
    image: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
  },
  {
    id: "ethereum",
    symbol: "eth",
    name: "Ethereum",
    rank: 6,
    price_usd: 3650.45,
    market_cap: 438_000_000_000,
    volume_24h: 22_100_000_000,
    change_1h: -0.08,
    change_24h: 0.92,
    change_7d: 3.15,
    circulating_supply: 120_400_000,
    category: "smart-contract",
    image: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
  },
  {
    id: "tether",
    symbol: "usdt",
    name: "Tether",
    rank: 7,
    price_usd: 1.0,
    market_cap: 140_000_000_000,
    volume_24h: 85_000_000_000,
    change_1h: 0.01,
    change_24h: 0.02,
    change_7d: 0.01,
    circulating_supply: 140_000_000_000,
    category: "stablecoin",
    image: "https://assets.coingecko.com/coins/images/325/large/Tether.png",
  },
  {
    id: "solana",
    symbol: "sol",
    name: "Solana",
    rank: 8,
    price_usd: 238.67,
    market_cap: 112_000_000_000,
    volume_24h: 6_400_000_000,
    change_1h: 0.45,
    change_24h: 3.21,
    change_7d: 8.9,
    circulating_supply: 470_000_000,
    category: "layer-1",
    image: "https://assets.coingecko.com/coins/images/4128/large/solana.png",
  },
  {
    id: "binancecoin",
    symbol: "bnb",
    name: "BNB",
    rank: 9,
    price_usd: 645.3,
    market_cap: 94_000_000_000,
    volume_24h: 2_100_000_000,
    change_1h: 0.05,
    change_24h: 1.1,
    change_7d: 2.4,
    circulating_supply: 145_000_000,
    category: "exchange",
    image: "https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png",
  },
  {
    id: "ripple",
    symbol: "xrp",
    name: "XRP",
    rank: 10,
    price_usd: 2.35,
    market_cap: 134_000_000_000,
    volume_24h: 5_800_000_000,
    change_1h: -0.2,
    change_24h: -1.5,
    change_7d: 6.2,
    circulating_supply: 57_000_000_000,
    category: "payments",
    image: "https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png",
  },
  {
    id: "cardano",
    symbol: "ada",
    name: "Cardano",
    rank: 11,
    price_usd: 1.12,
    market_cap: 39_000_000_000,
    volume_24h: 1_200_000_000,
    change_1h: 0.3,
    change_24h: 2.1,
    change_7d: 5.4,
    circulating_supply: 35_000_000_000,
    category: "layer-1",
    image: "https://assets.coingecko.com/coins/images/975/large/cardano.png",
  },
  {
    id: "dogecoin",
    symbol: "doge",
    name: "Dogecoin",
    rank: 12,
    price_usd: 0.42,
    market_cap: 61_000_000_000,
    volume_24h: 3_500_000_000,
    change_1h: 0.8,
    change_24h: 4.6,
    change_7d: 12.1,
    circulating_supply: 147_000_000_000,
    category: "meme",
    image: "https://assets.coingecko.com/coins/images/5/large/dogecoin.png",
  },
  {
    id: "tron",
    symbol: "trx",
    name: "TRON",
    rank: 13,
    price_usd: 0.28,
    market_cap: 24_000_000_000,
    volume_24h: 980_000_000,
    change_1h: 0.1,
    change_24h: 0.7,
    change_7d: 1.9,
    circulating_supply: 86_000_000_000,
    category: "layer-1",
    image: "https://assets.coingecko.com/coins/images/1094/large/tron-logo.png",
  },
  {
    id: "avalanche-2",
    symbol: "avax",
    name: "Avalanche",
    rank: 14,
    price_usd: 42.8,
    market_cap: 17_500_000_000,
    volume_24h: 720_000_000,
    change_1h: -0.15,
    change_24h: 1.4,
    change_7d: 7.3,
    circulating_supply: 410_000_000,
    category: "layer-1",
    image: "https://assets.coingecko.com/coins/images/12559/large/Avalanche_Circle_RedWhite_Trans.png",
  },
].map((c) => ({ ...c, updatedAt: now, source: "seed" }));

const categories = [
  { slug: "layer-1", name: "Layer 1", description: "Base blockchain networks", coin_count: 5 },
  { slug: "smart-contract", name: "Smart Contract", description: "Programmable blockchain platforms", coin_count: 1 },
  { slug: "stablecoin", name: "Stablecoins", description: "Fiat-pegged digital assets", coin_count: 1 },
  { slug: "exchange", name: "Exchange Tokens", description: "Native tokens of crypto exchanges", coin_count: 1 },
  { slug: "payments", name: "Payments", description: "Digital payment networks", coin_count: 1 },
  { slug: "meme", name: "Meme", description: "Community-driven meme coins", coin_count: 1 },
  { slug: "defi", name: "DeFi", description: "Decentralized finance protocols", coin_count: 0 },
  { slug: "ai", name: "AI", description: "AI-related crypto projects", coin_count: 0 },
].map((c) => ({ ...c, updatedAt: now }));

const exchanges = [
  { slug: "binance", name: "Binance", rank: 1, volume_24h: 18_000_000_000, trust_score: 10, country: "Global" },
  { slug: "coinbase", name: "Coinbase Exchange", rank: 2, volume_24h: 4_200_000_000, trust_score: 10, country: "United States" },
  { slug: "kraken", name: "Kraken", rank: 3, volume_24h: 1_800_000_000, trust_score: 10, country: "United States" },
  { slug: "okx", name: "OKX", rank: 4, volume_24h: 3_100_000_000, trust_score: 9, country: "Seychelles" },
  { slug: "bybit", name: "Bybit", rank: 5, volume_24h: 2_700_000_000, trust_score: 9, country: "Dubai" },
].map((e) => ({ ...e, updatedAt: now }));

const users = [
  {
    email: "demo@coinatlas.io",
    displayName: "Demo User",
    plan: "free",
    createdAt: now,
    updatedAt: now,
  },
  {
    email: "pro@coinatlas.io",
    displayName: "Pro Trader",
    plan: "pro",
    createdAt: now,
    updatedAt: now,
  },
];

const watchlists = [
  {
    userEmail: "demo@coinatlas.io",
    name: "Default",
    coinIds: ["bitcoin", "ethereum", "solana"],
    createdAt: now,
    updatedAt: now,
  },
  {
    userEmail: "pro@coinatlas.io",
    name: "Layer 1s",
    coinIds: ["bitcoin", "ethereum", "solana", "cardano", "avalanche-2"],
    createdAt: now,
    updatedAt: now,
  },
  {
    userEmail: "pro@coinatlas.io",
    name: "Memes",
    coinIds: ["dogecoin"],
    createdAt: now,
    updatedAt: now,
  },
];

const portfolios = [
  {
    userEmail: "demo@coinatlas.io",
    name: "Main",
    holdings: [
      { coinId: "bitcoin", amount: 0.15, avgBuyPrice: 62000 },
      { coinId: "ethereum", amount: 2.5, avgBuyPrice: 2800 },
    ],
    createdAt: now,
    updatedAt: now,
  },
  {
    userEmail: "pro@coinatlas.io",
    name: "Growth",
    holdings: [
      { coinId: "solana", amount: 40, avgBuyPrice: 145 },
      { coinId: "avalanche-2", amount: 120, avgBuyPrice: 28 },
      { coinId: "dogecoin", amount: 5000, avgBuyPrice: 0.18 },
    ],
    createdAt: now,
    updatedAt: now,
  },
];

const globalStats = {
  total_market_cap: 3_450_000_000_000,
  total_volume_24h: 148_000_000_000,
  btc_dominance: 55.7,
  eth_dominance: 12.7,
  active_cryptocurrencies: 14820,
  markets: 1240,
  fear_greed_index: 72,
  fear_greed_label: "Greed",
  updatedAt: now,
  source: "seed",
};

const listings = [
  {
    projectName: "Atlas Pay",
    website: "https://example.com/atlas-pay",
    contactEmail: "team@atlaspay.example",
    status: "pending",
    submittedAt: now,
  },
  {
    projectName: "Nova Chain",
    website: "https://example.com/nova",
    contactEmail: "hello@novachain.example",
    status: "reviewing",
    submittedAt: now,
  },
];

async function seed() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    // Uses DB name from MONGODB_URI path (coin_data), with a safe fallback.
    const db = client.db("coin_data");

    console.log(`Connected. Seeding database: ${db.databaseName}`);

    const collections = {
      coins,
      categories,
      exchanges,
      users,
      watchlists,
      portfolios,
      listings,
    };

    for (const [name, docs] of Object.entries(collections)) {
      const col = db.collection(name);
      await col.deleteMany({});
      if (docs.length) {
        const result = await col.insertMany(docs);
        console.log(`  ${name}: inserted ${result.insertedCount}`);
      } else {
        console.log(`  ${name}: empty`);
      }
    }

    await db.collection("global_stats").deleteMany({});
    await db.collection("global_stats").insertOne(globalStats);
    console.log("  global_stats: inserted 1");

    await db.collection("coins").createIndex({ id: 1 }, { unique: true });
    await db.collection("coins").createIndex({ rank: 1 });
    await db.collection("categories").createIndex({ slug: 1 }, { unique: true });
    await db.collection("exchanges").createIndex({ slug: 1 }, { unique: true });
    await db.collection("users").createIndex({ email: 1 }, { unique: true });
    await db.collection("watchlists").createIndex({ userEmail: 1 });
    await db.collection("portfolios").createIndex({ userEmail: 1 });

    console.log("Indexes created.");
    console.log("Seed complete.");
  } finally {
    await client.close();
  }
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
