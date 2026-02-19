# Deckible Premium Marketplace Redesign

This Next.js + TypeScript + Tailwind implementation reframes Deckible from a catalog into an intent-first marketplace.

## What is included

- UX audit and URL analysis of all provided pages (`docs/url-analysis.md`).
- New IA model centered on six user intents:
  - Improve Myself
  - Work Better
  - Connect With Others
  - Create & Express
  - Celebrate & Fun
  - Adult & Intimate
- Page templates:
  - Home (`/`)
  - Explore hub (`/explore`)
  - Intent pages (`/intents/[slug]`)
  - Marketplace grid (`/marketplace`)
  - Deck detail product page (`/decks/[slug]`)
  - Creator profile (`/creators/[slug]`)
  - Free decks (`/free-decks`)
- Design system foundations in Tailwind tokens and reusable card/nav patterns.
- Conversion modules on key screens: app download, email me link, try free sample.
- SEO metadata in root + deck detail pages.
- OpenGraph metadata + JSON-LD Product schema on deck pages.
- Mock data set: 18 decks and 6 creators.

## Run

```bash
npm install
npm run dev
```
