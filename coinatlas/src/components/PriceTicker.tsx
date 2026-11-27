import { getMarkets } from "@/lib/api";
import TickerMarquee, { type TickerItem } from "./TickerMarquee";

export default async function PriceTicker() {
  let items: TickerItem[] = [];
  try {
    const coins = await getMarkets(1, 25);
    items = coins
      .filter((c) => c && typeof c.current_price === "number")
      .map((c) => ({
        id: c.id,
        symbol: c.symbol,
        price: c.current_price,
        changePct: c.price_change_percentage_24h ?? 0,
        image: c.image,
      }));
  } catch {
    return null;
  }

  if (!items.length) return null;

  return <TickerMarquee items={items} durationSeconds={70} direction="right" />;
}
