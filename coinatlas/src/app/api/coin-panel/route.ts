import { NextResponse } from "next/server";
import {
  CoinGeckoNotFoundError,
  getCoin,
  getCoinChart,
  getCoinTickers,
} from "@/lib/api";

export const revalidate = 120;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const days = Number(searchParams.get("days") ?? 7);

  if (!id) {
    return NextResponse.json({ error: "missing id" }, { status: 400 });
  }

  try {
    const [coin, chart, ticks] = await Promise.all([
      getCoin(id),
      getCoinChart(id, Number.isFinite(days) && days > 0 ? days : 7),
      getCoinTickers(id).catch(() => ({ tickers: [] })),
    ]);

    const tickers = (ticks.tickers ?? [])
      .filter((t) => !t.is_anomaly && !t.is_stale)
      .slice(0, 10)
      .map((t) => ({
        name: t.market.name,
        identifier: t.market.identifier,
        pair: `${t.base}/${t.target}`,
        price: t.converted_last.usd,
        volume: t.converted_volume.usd,
        trustScore: t.trust_score,
        tradeUrl: t.trade_url,
      }));

    return NextResponse.json({
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol,
      image: coin.image?.small ?? coin.image?.thumb ?? "",
      price: coin.market_data.current_price.usd,
      changePct:
        coin.market_data.price_change_percentage_24h_in_currency?.usd ?? 0,
      marketCap: coin.market_data.market_cap?.usd ?? 0,
      volume24h: coin.market_data.total_volume?.usd ?? 0,
      prices: chart.prices ?? [],
      tickers,
    });
  } catch (err) {
    if (err instanceof CoinGeckoNotFoundError) {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }
    return NextResponse.json(
      { error: (err as Error).message ?? "unknown" },
      { status: 502 }
    );
  }
}
