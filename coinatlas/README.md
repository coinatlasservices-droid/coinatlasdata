# CoinAtlas

A modern, original cryptocurrency market tracker inspired by sites like
CoinMarketCap and CoinGecko. Built from scratch with Next.js, TypeScript, and
Tailwind CSS, using the free public CoinGecko API for live market data.

> This is an independent demo project. It does not reproduce any branding,
> logos, copy, or proprietary design from third-party sites.

## Features

- **Global market stats** — total market cap, 24h volume, BTC/ETH dominance
- **Trending coins strip** — most searched coins in the last 24h
- **Sortable coins table** — rank, price, 1h/24h/7d change, market cap,
  volume, circulating supply, 7-day sparkline
- **Instant search** — fuzzy search across the full CoinGecko catalogue
- **Coin detail pages** — interactive price chart (24h → All), 24h range
  meter, key market statistics, project description and links
- **Dark mode** — automatic system preference + manual toggle
- **Responsive** — works on mobile, tablet, and desktop
- **Cached & revalidated** — uses Next.js incremental cache with sensible
  revalidation windows to avoid hammering the CoinGecko free tier

## Tech

- **Next.js 14** (App Router, RSC, streaming)
- **TypeScript**
- **Tailwind CSS 3** with a custom design token system
- **CoinGecko public API** (no key required)
- **Hand-rolled SVG charts** (no chart library)

## Getting started

```bash
cd coinatlas
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Project structure

```
src/
  app/
    layout.tsx           # Root layout, header/footer, theme bootstrap
    page.tsx             # Home: global stats, trending, markets table
    loading.tsx          # Skeleton loading state
    error.tsx            # Error boundary
    not-found.tsx        # 404
    coin/[id]/page.tsx   # Coin detail page
  components/
    Header.tsx
    Footer.tsx
    GlobalStats.tsx
    TrendingStrip.tsx
    CoinsTable.tsx       # Client component: search/sort/filter
    Sparkline.tsx        # SVG mini-chart
    PriceChart.tsx       # Interactive SVG chart with range tabs
    PercentChange.tsx
    Pagination.tsx
    SearchBar.tsx        # Header search w/ live results
    ThemeScript.tsx
    ThemeToggle.tsx
  lib/
    api.ts               # Typed CoinGecko client
    format.ts            # Number/currency/date helpers
```

## Data attribution

All market data is sourced from the public
[CoinGecko API](https://www.coingecko.com/en/api). If you deploy this for any
real traffic, please switch to a paid plan and add an API key.

## License

MIT for the code in this repository. Market data belongs to its respective
providers.
