import { notFound } from "next/navigation";
import PlaceholderPage from "@/components/PlaceholderPage";

const slugMap: Record<string, { title: string; description: string }> = {
  "market-overview": {
    title: "Market Overview",
    description:
      "Total market cap, dominance, and macro indicators at a glance.",
  },
  spot: {
    title: "Spot Market",
    description:
      "Live spot volume, depth, and movers across centralized exchanges.",
  },
  "coins-count": {
    title: "Number of Cryptocurrencies",
    description:
      "Growth of the asset universe over time, with active vs delisted breakdowns.",
  },
  "bitcoin-treasuries": {
    title: "Bitcoin Treasuries",
    description:
      "Companies, ETFs, and countries holding BTC, ranked by exposure.",
  },
  "bnb-treasuries": {
    title: "BNB Treasuries",
    description: "BNB held by major entities and validators.",
  },
  "exchange-flows": {
    title: "Exchange Inflows / Outflows",
    description:
      "Net flows across major exchanges — a leading liquidity indicator.",
  },
  "fear-greed": {
    title: "Fear and Greed Index",
    description:
      "Atlas multi-factor sentiment gauge from extreme fear to extreme greed.",
  },
  "altcoin-season": {
    title: "Altcoin Season Index",
    description:
      "Are altcoins outperforming Bitcoin? Track the 90-day breadth indicator.",
  },
  "market-cycles": {
    title: "Market Cycle Indicators",
    description:
      "Long-term cycle tools: MVRV, NUPL, Puell Multiple, and more.",
  },
  "btc-dominance": {
    title: "Bitcoin Dominance",
    description:
      "Bitcoin's share of the total crypto market cap, charted over time.",
  },
  "atlas-20": {
    title: "Atlas 20 Index",
    description: "A market-cap-weighted basket of the top 20 crypto assets.",
  },
  "atlas-100": {
    title: "Atlas 100 Index",
    description:
      "Broader market exposure across the top 100 cryptocurrencies.",
  },
  etfs: {
    title: "Crypto ETFs",
    description: "Listed crypto ETF universe with AUM, flows, and premiums.",
  },
  "eth-etfs": {
    title: "Ethereum ETFs",
    description: "Ethereum spot and futures ETF flows, AUM, and tickers.",
  },
  derivatives: {
    title: "Derivatives Overview",
    description:
      "Open interest, funding, and basis across futures and perpetuals.",
  },
  liquidations: {
    title: "Liquidations",
    description:
      "Long vs short liquidations by exchange and asset, updated live.",
  },
  "funding-rates": {
    title: "Funding Rates",
    description:
      "Perpetual funding rates across venues — a quick sentiment tell.",
  },
};

export function generateStaticParams() {
  return Object.keys(slugMap).map((slug) => ({ slug }));
}

export default function DashboardSlug({ params }: { params: { slug: string } }) {
  const entry = slugMap[params.slug];
  if (!entry) notFound();
  return (
    <PlaceholderPage
      kicker="Dashboards"
      title={entry.title}
      description={entry.description}
    />
  );
}
