# Bruno Trindade — Portfolio

Personal portfolio for **Bruno Trindade** (Product Engineer @ Morada.ai), built with Next.js App Router, strict TypeScript, and Tailwind CSS v4.

## Stack

- **Framework:** Next.js 16 (App Router) + React 19
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + CSS custom properties (Dark / Light themes without FOUC)
- **Typography:** IBM Plex Sans & IBM Plex Mono via `next/font/google`
- **Deploy target:** Vercel

## Architecture

- **Single source of truth:** `src/content/portfolio.ts` holds all bilingual (`pt-BR` / `en`) profile data, experience, projects, Kashi interactive pipeline stages, education, core stack, JSON-LD (`Person` + `ProfilePage`), and Markdown generators (`getLlmsMarkdown`, `getPageMarkdown`).
- **Agent-ready layer:**
  - `GET /llms.txt` (`src/app/llms.txt/route.ts`) — concise agent index in `text/markdown; charset=utf-8` (`?lang=en` supported).
  - `GET /index.md` (`src/app/index.md/route.ts`) — complete page representation in `text/markdown; charset=utf-8` (`?lang=en` supported).
  - Content negotiation via `src/proxy.ts` — requests to `/` with `Accept: text/markdown` rewrite transparently to `/index.md` and emit `Vary: Accept`.
- **SEO & Metadata:** Dynamic OpenGraph card (`src/app/opengraph-image.tsx`), generated favicon (`src/app/icon.tsx`), `robots.ts`, `sitemap.ts`, and `Person` + `ProfilePage` JSON-LD.
- **Resume:** Served statically from `public/CV_BrunoTrindade.pdf`.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Environment Variables

Optional canonical URL override (falls back to `VERCEL_PROJECT_PRODUCTION_URL`, then `http://localhost:3000`):

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```
