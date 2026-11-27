---
name: images
description: >-
  Manage Coin Atlas coin logos under public/images/coins. Use when adding,
  replacing, or wiring featured token logos (ATC, USDA, ILUC, MAX) from
  Atlantis ecosystem sites (atcscan.io, atc20tokens.site, atlantispro.io),
  or when the user mentions /images, coin logos, or token icons.
---

# Images (coin logos)

## Layout

Store logos in `coinatlas/public/images/coins/` (served as `/images/coins/<file>`).

Primary AtlantisChain Cryptocurrency logos (from [atlantischain.org](https://atlantischain.org/)):

```
atc.webp / atc.png     # ATC (from atc20tokens CDN)
usda.png               # Stablecoin page
iluc.png max.png au.png ac.png usdb.png cnyc.png gbpa.png gold.png apec.png dino.png
```

Keep logos ≤ 256×256 PNG/WebP. Do not commit multi‑MB originals.

## Sources

| Asset | Source |
|-------|--------|
| Cryptocurrency logos | [atlantischain.org](https://atlantischain.org/) coin pages (`gallery/…Logo…png` or `gallery_gen/…`) |
| ATC official icon | `https://pub-c7e830473d4248d3ac5ba3b847624e30.r2.dev/news/ATC_icon.webp` |
| Live prices | [atlantispro.io/markets](https://atlantispro.io/markets) |

## Workflow: add or refresh a logo

1. Download the asset into `coinatlas/public/images/coins/`.
2. Prefer `webp` or `svg`; keep a `png` fallback for ATC.
3. Name files by lowercase symbol: `atc.webp`, `usda.svg`, …
4. Point `FEATURED_META[id].image` in `src/lib/featuredCoins.ts` to `/images/coins/<file>`.
5. If using `next/image` with remote hosts, add the hostname to `next.config.mjs` `images.remotePatterns`. Local `/images/...` needs no config.
6. Restart `npm run dev` if assets were added while the server was running.

## Wiring

Featured coins read logos from `FEATURED_META` in `src/lib/featuredCoins.ts`. Do not invent letter-avatar data URIs for ATC when an official file exists.

## Do not

- Commit huge marketing banners/videos into `public/images/coins/`
- Hotlink flaky third-party icon CDNs for featured tokens when a local copy exists
- Put secrets or `.env` files under `public/`
