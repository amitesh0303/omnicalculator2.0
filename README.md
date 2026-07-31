# OmniCalculator 2.0

A fast, free, ad-friendly calculator hub built with Next.js (App Router), TypeScript, and
Tailwind CSS. It ships with **29 calculators** across four categories, plus the SEO structure
and legal pages typically needed to apply for and run **Google AdSense**.

## Categories & calculators

- **Finance & Money (9):** Loan/EMI, Mortgage, Compound Interest, Simple Interest, SIP /
  recurring investment, Discount, Tip, ROI, Salary / take-home pay.
- **Health & Fitness (7):** BMI, BMR, Calorie needs, Body Fat % (U.S. Navy method), Ideal
  Weight, Age, Pregnancy due date.
- **Math & Statistics (6):** Percentage, Average (mean/median), GCD & LCM, Quadratic equation
  solver, Standard deviation, Ratio / proportion.
- **Everyday & Conversions (7):** Unit converter (length/weight/temperature/volume), Date
  difference, Time add/subtract, Currency converter, Fuel cost, Speed/Distance/Time, GPA.

Every calculator page includes an interactive tool, a plain-English "how to use" guide, the
underlying formula, and an FAQ section marked up with `FAQPage` JSON-LD for rich search
snippets — all designed to satisfy AdSense's requirement for genuine, useful page content
around each ad placement.

## Project structure

```
src/
  app/
    page.tsx                  Homepage
    [category]/page.tsx       Category listing (finance, health, math, everyday)
    calculators/page.tsx      Full calculator directory
    calculators/[slug]/page.tsx  Individual calculator page (SEO + ad slots)
    about|contact|privacy-policy|terms|disclaimer/page.tsx  AdSense-required content pages
    sitemap.ts, robots.ts, ads.txt/route.ts
  components/
    calculators/{finance,health,math,everyday}/*.tsx   One component per calculator
    layout/Header.tsx, Footer.tsx
    ads/AdSlot.tsx             Reserved ad placement (real AdSense unit or placeholder)
    ui/Field.tsx, ResultCard.tsx
  lib/
    calculators/registry.ts   Central metadata registry (SEO copy, formulas, FAQ, component)
    calculators/categories.ts
    site.ts                   Site-wide config (name, URL, AdSense client ID)
    format.ts                 Currency/number formatting helpers
```

Adding a new calculator means: build a component in `components/calculators/<category>/`,
then add one entry to `lib/calculators/registry.ts`. The route, sitemap entry, nav/footer
links, and SEO metadata are all generated automatically from that registry.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Monetizing with Google AdSense

1. Apply for an AdSense account and get your publisher ID (`ca-pub-XXXXXXXXXXXXXXXX`).
2. Copy `.env.example` to `.env.local` and set:
   ```
   NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
   ```
3. Once set, the AdSense script loads automatically in `app/layout.tsx`, every `<AdSlot />`
   renders a real ad unit, and `/ads.txt` auto-populates with your publisher entry.
4. Before submitting your site for AdSense review:
   - Update `src/lib/site.ts` with your real production domain.
   - Replace the placeholder support email in `app/contact/page.tsx`.
   - Deploy to a real domain — AdSense will not approve `localhost` or preview URLs.
   - Make sure you have enough original content (this template ships with unique
     how-to/FAQ/formula copy on every calculator page) and clear navigation, which this
     project already provides via the Header, Footer, and category pages.
5. Ad placements (`<AdSlot />`) are already positioned on the homepage, category pages, and
   every calculator page (in-article + sidebar) — without an AdSense client ID configured,
   they render as neutral placeholders so layout spacing doesn't shift once ads go live.

## Build & lint

```bash
npm run build
npm run lint
```

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router, static generation for all calculator/category pages)
- TypeScript
- Tailwind CSS 4
- No external UI or state-management libraries — all calculator logic is self-contained
  `useState`/`useMemo` React components for fast load times and minimal JS payload.

## Disclaimer

Calculators on this site provide estimates for general informational and educational purposes
only and are not a substitute for professional financial, medical, or legal advice.
