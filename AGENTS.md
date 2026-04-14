# AGENTS.md

## Project
Personal blog built on a customized Tailwind UI + Next.js template.

## North Star
Ship a production-ready V1 that feels lived-in: real-feeling placeholder stories, consistent voice, believable archive depth, and safe/repeatable publishing workflows.

## Local Run / Build
1. Use Node `22.12.0` and npm `10.9.0` (see `package.json` `volta`).
2. Install deps: `npm ci` (or `npm install` if lock update is intended).
3. Create `.env.local` with:
   `NEXT_PUBLIC_SITE_URL=https://your-domain.com`
4. Run dev server: `npm run dev`
5. Build: `npm run build`
6. Start prod build locally: `npm run start`
7. Lint: `npm run lint`

Notes:
- Container/devbox setup notes currently live in `local-codex-docker/` (not `docker/`).
- This repo currently has a dirty working tree; do not auto-revert unrelated changes.

## Environment Quirks
- In some Docker/devbox sessions, Git will fail with `detected dubious ownership in repository at '/workspace'` until you run:
  `git config --global --add safe.directory /workspace`
- Recent Docker run command updates added:
  `--security-opt seccomp=unconfined`
  `--security-opt apparmor=unconfined`
  This appears to restore Codex read/write behavior inside `/workspace`.
- Saved container/bootstrap commands are in `local-codex-docker/saved-commands.sh`.

## Key Directories
- `src/app/` App Router routes and page-level content.
- `src/app/articles/*/page.mdx` Long-form posts with frontmatter-like exported `article` object.
- `src/components/` Shared UI primitives/layout.
- `src/lib/articles.ts` Article discovery (`fast-glob`) and metadata aggregation.
- `src/images/` Locally bundled images (photos, logos, avatars).
- `local-codex-docker/` Optional containerized dev setup and runbook.

## Conventions
- TypeScript + strict mode.
- Path alias `@/*` -> `src/*`.
- Content for posts is MDX route-based, not a CMS.
- Keep existing component/style patterns; prefer small incremental edits.

## Content System Overview
- Post source of truth: each `src/app/articles/<slug>/page.mdx` exports:
  - `article` object: `title`, `description`, `author`, `date`, optional `tags`
  - `metadata` for Next.js
  - default export rendering `ArticleLayout`
- Article index pages call `getAllArticles()` from `src/lib/articles.ts`.
- Article tags are derived dynamically from MDX metadata and exposed on `/articles` as URL-driven filters (`/articles?tag=travel`).
- RSS route: `src/app/feed.xml/route.ts` crawls rendered article pages and builds feed XML.
- The old template `speaking` route is now retired from navigation and redirects to `/articles`.
- Static page cleanup still relevant for parts of `articles` intro and smaller placeholder/link issues elsewhere.

## Known Issues / TODOs
- About image import blocker is resolved (`@/images/jmh-portrait.jpg` is in use).
- The old `speaking`/Travel page has been removed from navigation and replaced with a redirect to `/articles`.
- Multiple placeholder links (`href="#"`) still present across Home and About.
- Home/About include social placeholders (X/Instagram) and Home resume CTA still points to `#`.
- Newsletter form posts to static thank-you page only (no actual subscription backend).
- RSS feed description has been replaced with site-authentic copy and the footer now links to `/feed.xml`.
- Security audit tooling is no longer network-blocked, but remaining moderate/low findings still need triage.
- Article taxonomy now uses file-based `tags` in MDX; next likely content task is refining tag conventions and cleaning remaining placeholder links.

## Security Checklist
Run these before production deploy and record results in `SECURITY.md`:
1. `npm ci`
2. `npm audit --package-lock-only --json`
3. `npm run build`
4. `npm run lint`
5. `rg -n "(API_KEY|SECRET|TOKEN|PASSWORD|PRIVATE_KEY|BEGIN RSA|BEGIN OPENSSH|AKIA)" -g'!*package-lock.json' .`
6. Verify headers from `next.config.mjs` are present in prod response.
7. Confirm `NEXT_PUBLIC_SITE_URL` points to canonical HTTPS domain.

## How To Pick The Next Task
1. Start from `BACKLOG.md` and pick the highest-priority unblocked item.
2. Complete exactly one backlog item end-to-end per round (code + validation + docs update).
3. Prefer tasks that directly reduce launch risk: security, build health, primary-page template cleanup, archive credibility, image performance.
4. If blocked, add a short `Decision Needed` section to the active doc, choose the safest default, continue.
5. After each round, update `BACKLOG.md` status and append evidence to `SECURITY.md` or relevant doc.
