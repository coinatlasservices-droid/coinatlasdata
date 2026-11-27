import type { IconName, Tone } from "./MenuIcon";

export type MenuItem = {
  label: string;
  href: string;
  icon: IconName;
  tone: Tone;
  badge?: { label: string; tone: "brand" | "positive" };
  external?: boolean;
};

export type MenuSection = {
  heading?: string;
  items: MenuItem[];
};

export type MenuConfig = {
  id: string;
  label: string;
  layout: "grid" | "list";
  sections: MenuSection[];
  width?: number; // px override
};

export const menuConfigs: MenuConfig[] = [
  {
    id: "cryptocurrencies",
    label: "Cryptocurrencies",
    layout: "grid",
    width: 920,
    sections: [
      {
        heading: "Cryptocurrencies",
        items: [
          { label: "Ranking", href: "/", icon: "chart", tone: "blue" },
          {
            label: "Categories",
            href: "/categories",
            icon: "list",
            tone: "red",
          },
          {
            label: "Historical Snapshots",
            href: "/historical-snapshots",
            icon: "clock",
            tone: "amber",
          },
          {
            label: "Token unlocks",
            href: "/token-unlocks",
            icon: "lock",
            tone: "green",
          },
          { label: "Yield", href: "/yield", icon: "leaf", tone: "purple" },
          {
            label: "Real-World Assets",
            href: "/category/real-world-assets-rwa",
            icon: "globe",
            tone: "blue",
          },
        ],
      },
      {
        heading: "Leaderboards",
        items: [
          {
            label: "Trending",
            href: "/?view=trending",
            icon: "fire",
            tone: "red",
          },
          {
            label: "Upcoming",
            href: "/upcoming",
            icon: "calendar",
            tone: "purple",
          },
          {
            label: "Recently Added",
            href: "/?view=new",
            icon: "sprout",
            tone: "indigo",
          },
          {
            label: "Gainers & Losers",
            href: "/?view=gainers",
            icon: "trend-up",
            tone: "green",
          },
          {
            label: "Most Visited",
            href: "/?view=most-visited",
            icon: "eye",
            tone: "teal",
          },
          {
            label: "Community Sentiment",
            href: "/community-sentiment",
            icon: "gauge",
            tone: "blue",
          },
          {
            label: "Chain Ranking",
            href: "/chain-ranking",
            icon: "chain",
            tone: "amber",
          },
        ],
      },
      {
        heading: "Prediction Markets",
        items: [
          {
            label: "Trending",
            href: "/prediction-markets",
            icon: "fire",
            tone: "red",
          },
          {
            label: "New",
            href: "/prediction-markets/new",
            icon: "sprout",
            tone: "green",
          },
          {
            label: "Crypto",
            href: "/prediction-markets/crypto",
            icon: "btc",
            tone: "orange",
          },
          {
            label: "Politics",
            href: "/prediction-markets/politics",
            icon: "globe",
            tone: "purple",
          },
          {
            label: "Sports",
            href: "/prediction-markets/sports",
            icon: "trophy",
            tone: "amber",
          },
          {
            label: "Finance",
            href: "/prediction-markets/finance",
            icon: "briefcase",
            tone: "indigo",
          },
          {
            label: "Tech",
            href: "/prediction-markets/tech",
            icon: "code",
            tone: "teal",
          },
        ],
      },
      {
        heading: "NFT",
        items: [
          {
            label: "Overall NFT Stats",
            href: "/nfts",
            icon: "bar-chart",
            tone: "blue",
          },
          {
            label: "Upcoming Sales",
            href: "/nfts/upcoming",
            icon: "calendar",
            tone: "green",
          },
        ],
      },
    ],
  },
  {
    id: "dashboards",
    label: "Dashboards",
    layout: "grid",
    width: 980,
    sections: [
      {
        heading: "Markets",
        items: [
          {
            label: "Market Overview",
            href: "/dashboards/market-overview",
            icon: "chart",
            tone: "purple",
          },
          {
            label: "Spot Market",
            href: "/dashboards/spot",
            icon: "circle-dot",
            tone: "blue",
          },
          {
            label: "No. of Cryptocurrencies",
            href: "/dashboards/coins-count",
            icon: "hash",
            tone: "green",
          },
          {
            label: "Bitcoin Treasuries",
            href: "/dashboards/bitcoin-treasuries",
            icon: "btc",
            tone: "orange",
          },
          {
            label: "BNB Treasuries",
            href: "/dashboards/bnb-treasuries",
            icon: "diamond",
            tone: "amber",
          },
          {
            label: "Exchange Inflows/Outflows",
            href: "/dashboards/exchange-flows",
            icon: "fund-flow",
            tone: "blue",
          },
        ],
      },
      {
        heading: "Indicators",
        items: [
          {
            label: "Fear and Greed Index",
            href: "/dashboards/fear-greed",
            icon: "gauge",
            tone: "red",
          },
          {
            label: "Altcoin Season Index",
            href: "/dashboards/altcoin-season",
            icon: "altseason",
            tone: "teal",
          },
          {
            label: "Market Cycle Indicators",
            href: "/dashboards/market-cycles",
            icon: "waves",
            tone: "green",
          },
          {
            label: "Bitcoin Dominance",
            href: "/dashboards/btc-dominance",
            icon: "btc",
            tone: "orange",
          },
          {
            label: "Atlas 20 Index",
            href: "/dashboards/atlas-20",
            icon: "numbers",
            tone: "blue",
          },
          {
            label: "Atlas 100 Index",
            href: "/dashboards/atlas-100",
            icon: "numbers",
            tone: "indigo",
          },
        ],
      },
      {
        heading: "ETF Flows",
        items: [
          {
            label: "Crypto ETFs",
            href: "/dashboards/etfs",
            icon: "bar-chart",
            tone: "purple",
          },
          {
            label: "Bitcoin ETFs",
            href: "/etfs",
            icon: "btc",
            tone: "orange",
          },
          {
            label: "Ethereum ETFs",
            href: "/dashboards/eth-etfs",
            icon: "diamond",
            tone: "indigo",
          },
        ],
      },
      {
        heading: "Derivatives",
        items: [
          {
            label: "Overview",
            href: "/dashboards/derivatives",
            icon: "bolt",
            tone: "blue",
          },
          {
            label: "Liquidations",
            href: "/dashboards/liquidations",
            icon: "swap",
            tone: "red",
          },
          {
            label: "Funding Rates",
            href: "/dashboards/funding-rates",
            icon: "candles",
            tone: "cyan",
          },
        ],
      },
    ],
  },
  {
    id: "dexscan",
    label: "DexScan",
    layout: "list",
    width: 280,
    sections: [
      {
        items: [
          {
            label: "Signals",
            href: "/dex/signals",
            icon: "bell",
            tone: "green",
            badge: { label: "New", tone: "brand" },
          },
          {
            label: "Trending",
            href: "/dex/trending",
            icon: "fire",
            tone: "red",
          },
          { label: "New", href: "/dex/new", icon: "sprout", tone: "purple" },
          {
            label: "Gainers",
            href: "/dex/gainers",
            icon: "trend-up",
            tone: "green",
          },
          {
            label: "Meme Explorer",
            href: "/dex/meme-explorer",
            icon: "smile",
            tone: "amber",
          },
          {
            label: "Top Traders",
            href: "/dex/top-traders",
            icon: "trophy",
            tone: "indigo",
          },
        ],
      },
    ],
  },
  {
    id: "exchanges",
    label: "Exchanges",
    layout: "list",
    width: 320,
    sections: [
      {
        heading: "Centralized Exchanges",
        items: [
          {
            label: "Spot",
            href: "/exchanges/cex-spot",
            icon: "diamond",
            tone: "blue",
          },
          {
            label: "Derivatives",
            href: "/exchanges/cex-derivatives",
            icon: "triangle",
            tone: "indigo",
          },
        ],
      },
      {
        heading: "Decentralized Exchanges",
        items: [
          {
            label: "Spot",
            href: "/exchanges/dex-spot",
            icon: "grid",
            tone: "blue",
          },
          {
            label: "Derivatives",
            href: "/exchanges/dex-derivatives",
            icon: "triangles",
            tone: "indigo",
          },
        ],
      },
    ],
  },
  {
    id: "community",
    label: "Community",
    layout: "list",
    width: 260,
    sections: [
      {
        items: [
          {
            label: "Feeds",
            href: "/community/feeds",
            icon: "rss",
            tone: "blue",
          },
          {
            label: "Topics",
            href: "/community/topics",
            icon: "hash",
            tone: "green",
          },
          {
            label: "Lives",
            href: "/community/lives",
            icon: "mic",
            tone: "rose",
          },
          {
            label: "Articles",
            href: "/community/articles",
            icon: "file",
            tone: "purple",
          },
          {
            label: "Sentiment",
            href: "/community/sentiment",
            icon: "gauge",
            tone: "blue",
          },
        ],
      },
    ],
  },
  {
    id: "more",
    label: "More",
    layout: "list",
    width: 220,
    sections: [
      {
        items: [
          {
            label: "Products",
            href: "/products",
            icon: "box",
            tone: "blue",
          },
          {
            label: "Build",
            href: "/build",
            icon: "code",
            tone: "indigo",
          },
        ],
      },
    ],
  },
];
