# CURRENT_STATE

## Stack + Runtime
- Next.js App Router + TypeScript + MDX.
- Tailwind CSS v4 + Headless UI.
- Package manager: npm (`package-lock.json` present).
- Volta pins Node `22.12.0`, npm `10.9.0`.

## Content Location
- Home/About/Projects/Travel/Uses pages: `src/app/*/page.tsx`.
- Articles: `src/app/articles/<slug>/page.mdx`.
- Article index/feed wiring: `src/lib/articles.ts`, `src/app/feed.xml/route.ts`.
- Images: local static imports from `src/images/*` plus one article-local PNG.

## Template/Filler Status
- Heavy template remnants in:
  - `src/app/projects/page.tsx`
  - `src/app/speaking/page.tsx` (used as Travel)
  - `src/app/uses/page.tsx`
  - `src/app/articles/page.tsx` intro text
  - all current MDX posts
- Placeholder links still present (`href="#"`) in multiple pages.
- RSS description is still generic (`"Your blog description"`).

## Build + Ops Assumptions
- Standard Next scripts: `dev`, `build`, `start`, `lint`.
- Optional Docker remote-dev setup in `docker/`.
- Requires `NEXT_PUBLIC_SITE_URL` for RSS generation and metadata alternate feed link.

## Known Risks
- Likely build break: `src/app/about/page.tsx` imports missing `@/images/portrait.jpg`.
- Security audit not yet complete due npm registry DNS/network failure in this environment.
- Social and newsletter flows are partially placeholder.
