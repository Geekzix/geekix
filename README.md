# Geekix Landing Page

The Geekix corporate landing page — **Technology for everyone. Solutions for every organization.**

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, and custom SVG/CSS visuals. Content lives in `content/site-content.ts`, separate from presentation components.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
pnpm dev     # start the development server
pnpm build   # production build
pnpm start   # serve the production build
pnpm lint    # Biome checks
pnpm format  # format files with Biome
```

## Launch configuration

Copy `.env.example` to `.env.local` and set confirmed values before launch:

- `NEXT_PUBLIC_SITE_URL` — official domain, used for canonical metadata, Open Graph URLs, sitemap, and robots.
- `NEXT_PUBLIC_CONTACT_EMAIL` — official contact address. When set, contact CTAs open a `mailto:` link and the address appears in the footer. No placeholder address is published until it is configured.

Public products are listed in `content/site-content.ts` under `products`. The section shows an honest zero-state statement while the list is empty and automatically renders cards when products are added.
