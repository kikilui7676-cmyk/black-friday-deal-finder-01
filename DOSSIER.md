# Dossier — DealCheck: Black Friday deal finder (black-friday-deal-finder-01)

## What this is

DealCheck is a static, single-purpose Black Friday deal finder. It lists
36 real Black Friday / Cyber Monday deals from 4 stores (Amazon, Best Buy,
Walmart, Target) across 14 categories, each with its product, store, store
link, sale price, usual price, discount, the time its price was checked, the
source the price was read in, and an honest "is it really a deal" verdict.
It runs in a browser from static files with no network request, on desktop
and on a phone. Search and filters (category, store, minimum discount,
new-lows-only) and sorting (biggest % off, biggest $ saving, lowest price,
name) all work client-side; every deal has its own page with the evidence
behind the verdict, and a method page explains how prices were checked.

## How the deals were researched

All 36 deals were found and checked on Black Friday itself, Friday
27 November 2026, between 09:58 and 10:25 UTC (16:58–17:25 WIB), by the
agent that built this site. Prices were read in published Black Friday
roundups that name the store, and headline prices were cross-checked
against a second roundup wherever one existed:

| Source read | Deals it supports |
| --- | --- |
| TradingView / Benzinga, "Black Friday 2026 Tech Deals" (27 Nov 2026) | AirPods Pro 3 $149/$249; Sony WH-1000XM5 $169/$399.99; Beats Studio Pro $99/$299; Beats Solo 4 $79.99/$199.99; TCL 65" Fire TV $229.99/$469.99; Hisense 65" Roku TV $228/$398; MacBook Air M5 $1,049/$1,299; HP OmniBook 5 $449.99/$799.99; Galaxy S26 FE $499.99/$699.99; Kindle Paperwhite $129.99/$199.99; Samsung 9100 Pro 2TB $349.99/$679.97 |
| TechResearchOnline, "Black Friday Sales 2026" (27 Nov 2026) | Sony WH-1000XM6 $348/$459; Kindle Colorsoft $169/$289 |
| TechRadar, "150+ Best Black Friday deals 2026" live blog (23 Nov 2026) | LG C6 65" OLED $1,399.99/$2,699.99; Apple Watch Series 12 $329/$399; Nothing Phone (3) $499/$699; DualSense $54.99/$74.99; Nespresso Vertuo Pop $59/$99; Blink Doorbell 2K+ $34.99/$79.99; Fire TV Stick 4K $19.99/$59.99 |
| Popular Science, "200+ Amazon Black Friday deals" (24 Nov 2026) | KitchenAid Artisan $349/$499.99; Ninja Air Fryer XL $89.99/$179.99; Breville Barista Express $494.95/$699.95; Dyson V9 Motorbar $269.95/$599.99; Dyson Airwrap i.d. $499.99/$709.99 |
| DealNews, Walmart Black Friday roundup (26 Nov 2026) | Shark Detect Lift-Away $144/$380; Ninja SLUSHi $169/$319; LEGO Red Panda $15/$30; LEGO Jango Fett Helmet $35/$70; LEGO Koenigsegg Jesko $25/$50; Hogwarts Legacy PS5 $15/$30; Madden NFL 27 PS5 $30/$70 |
| Product Bible, Amazon Black Friday price check (19 Nov 2026) | Ring Battery Doorbell 2K $39.99 / typically $99.99 ("Lowest ever"); LG C6 list $2,699.99 |
| BuzzFeed, Black Friday style deals (19 Nov 2026) | Coach Tabby bag $325/$650 ("best price ever"); UGG Classic Micro boots $97.99/$139.95 ("new lowest price") |
| NerdSnack, "Black Friday 2026 deals for nerds" (26 Nov 2026) | Nintendo Switch 2 + Mario Kart bundle $499.99/$549.99, 22 Nov–5 Dec |
| PC Guide (25 Nov 2026) | LG C6 $1,399.99 vs $2,699.99, "48% off, $1,300 saving" |

## How a price was verified

1. The usual price must be the store's own list price before the sale —
   never an invented anchor. Where two roundups disagreed (AirPods Pro 3:
   $149 vs $179; MacBook Air M5: $1,049 vs $989), the price corroborated by
   the most recent and by a second source was used.
2. The discount must add up: (usual − sale) ÷ usual, rounded to a whole
   percent. Every card shows the same maths; the site computes it from the
   two prices, it is never typed in.
3. The verdict is honest: **NEW LOW** (7 deals — the sources have never
   tracked it cheaper), **STRONG DEAL** (27 deals — a deep cut on a real
   list price), **SOLID DEAL** (1 deal — a fair cut), **ROUTINE SALE**
   (1 deal — the Switch 2 bundle, only 9% off, flagged and explained: the
   console itself is not discounted anywhere).
4. Every deal links to its store: the link opens the store's search for
   that exact product, so a shopper can verify the price before buying.
5. Left out on purpose: deals whose usual price could not be verified,
   prices reported by only one thin source, and any deal that needed a
   coupon code, a membership or a trade-in to reach its headline price.

Total saving across all 36 deals: $6,185.96. Deepest cut: Fire TV Stick 4K
and Beats Studio Pro, both 67% off. Biggest single saving: LG C6 OLED,
$1,300 off.

## How to run the site

```sh
node serve.ts
```

Then open http://localhost:8080. No build step; no network requests at
runtime — every deal lives in `app/data.js` and every file the page loads
is under `app/`.

## Files

- `main.ts` — hands the site in: copies `app/` and `screenshots/` to the
  output directory and writes `dossier.json` with the vendored library.
- `serve.ts` — static file server for local testing.
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged.
- `app/index.html`, `app/style.css` — page shell and design.
- `app/data.js` — the 36 deals, each with store, category, prices, store
  link, check time, source, verdict and evidence note.
- `app/views.js` — card, list and deal-detail HTML.
- `app/filters.js` — filtering and sorting (pure functions).
- `app/main.js` — routing (`#/`, `#/deal/<id>`, `#/method`), the finder
  page, and wiring the search/filter controls.
- `screenshots/` — 4 real renders of the site, taken with headless
  Chromium (Playwright) from the served site:
  - `1-deals.jpg` — desktop 1280×800, home: hero, stats, biggest discounts.
  - `2-deal.jpg` — desktop 1280×800, AirPods Pro 3 detail page with verdict.
  - `3-deal-phone.jpg` — phone 390×844, home layout.
  - `4-search.jpg` — desktop 1280×800, search "lego" applied: 3 of 36 deals.
- `shots.json` — which view each screenshot was taken of.
- `dossier.json` — generated by `main.ts` (see "Run it" above).

## Screenshots

Taken 27 Nov 2026 with Playwright + Chromium headless shell
(159.0.8154.6) from the site served locally by `node serve.ts --port 8091`,
waiting for `window.__shotReady` before each capture. Unedited renders of
the site's own code.
