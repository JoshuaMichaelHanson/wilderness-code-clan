# CURRENT_STATE

## Stack + Runtime
- Next.js App Router + TypeScript + MDX.
- Tailwind CSS v4 + Headless UI.
- Package manager: npm (`package-lock.json` present).
- Volta pins Node `22.12.0`, npm `10.9.0`.
- Current verified Next.js toolchain: `next@15.5.15`, `@next/mdx@15.5.15`, `eslint-config-next@15.5.15`.

## Content Location
- Home/About/Projects/Uses pages: `src/app/*/page.tsx`.
- Articles: `src/app/articles/<slug>/page.mdx`.
- Article index/feed wiring: `src/lib/articles.ts`, `src/app/feed.xml/route.ts`.
- Images: local static imports from `src/images/*` plus one article-local PNG.
- Legacy route note: `src/app/speaking/page.tsx` now redirects to `/articles` and is no longer a navigational section.
- Article taxonomy note: tags now live directly in each MDX article export and are aggregated dynamically at runtime/build time.

## Template/Filler Status
- Heavy template remnants in:
  - `src/app/articles/page.tsx` intro text
- `src/app/projects/page.tsx` now uses real project data and links from personal GitHub repos, with custom local SVG logos.
- `src/app/uses/page.tsx` now uses owner-provided hardware/software/gear data instead of template content.
- MDX archive now contains 10 personal placeholder posts (no longer template aerospace copy).
- Placeholder links still present (`href="#"`) in multiple pages:
  - `src/app/page.tsx` (social + `Download CV`)
  - `src/app/about/page.tsx` (social)
- RSS feed now uses site-authentic description copy and is linked from the footer.

## Current Content Snapshot
- Home page is personalized with real work history, local photos, and article feed wiring, but still contains placeholder social links and a `Download CV` link to `#`.
- About page is mostly custom biography copy with local portrait image, but X/Instagram links still point to `#`.
- Projects page is already rewritten with real repositories and live links.
- Articles archive contains 10 personal placeholder posts under `src/app/articles/*/page.mdx`.
- Uses page now reflects the owner’s actual workstation, gaming rig, development tools, rides, and garage equipment.
- Travel is no longer a top-level section; topic separation is expected to happen later via article taxonomy/tags instead of dedicated static pages.
- The articles index now supports dynamic tag filtering with a textbox + datalist suggestions and shareable URL filters such as `/articles?tag=travel`.

## Build + Ops Assumptions
- Standard Next scripts: `dev`, `build`, `start`, `lint`.
- Optional Docker remote-dev setup is documented in `local-codex-docker/`.
- Requires `NEXT_PUBLIC_SITE_URL` for RSS generation and metadata alternate feed link.

## Repo + Environment Notes
- Working tree is intentionally dirty; many tracked files already differ from the original template baseline.
- In some container sessions, run `git config --global --add safe.directory /workspace` before using Git commands.
- Read/write access inside `/workspace` was re-verified on `2026-04-11` after Docker run command changes added `--security-opt` overrides.
- Removal of the `Travel` nav item and the `/speaking` redirect to `/articles` were validated with `npm run lint` and `npm run build` on 2026-04-12.

## Known Risks
- Security audit still has unresolved moderate/low findings and needs formal triage/risk acceptance.
- Social/newsletter flows are partially placeholder.
