# BACKLOG

## Priority Legend
- `P0`: launch blocker / high risk
- `P1`: high-value before V1 launch
- `P2`: post-launch polish

## Active Backlog
- [x] `P0` Round 1: Establish security baseline hardening and verification log.
- [x] `P0` Round 2: Complete security verification commands (`npm ci`, `npm audit --package-lock-only --json`, `npm run build`, `npm run lint`) once registry DNS/network access is restored.
- [x] `P0` Round 3: Remediate critical `next` audit findings and rerun `npm audit --package-lock-only --json`, `npm run build`, and `npm run lint`.
- [x] `P0` Round 4: Remediate or formally accept risk for remaining high `npm audit` findings (`tar`, `@tailwindcss/postcss`, `@tailwindcss/oxide`) and rerun audit.
- [x] `P0` Fix build blocker in `src/app/about/page.tsx` (remove bad `portrait.jpg` import) and verify `npm run build`.
- [x] `P0` Replace all template MDX posts with authentic placeholder stories (minimum 10 believable archive posts).
- [x] `P0` Replace template-heavy primary pages (`articles` intro copy remains).
- [ ] `P1` Remove placeholder links (`href="#"`) or route them to real destinations/disabled states (currently in Home and About).
- [ ] `P1` Triage and document remaining moderate/low `npm audit` findings (no current high/critical).
- [ ] `P1` Add baseline SEO/social metadata (`openGraph`, `twitter`, canonical/metadataBase) across key pages.
- [x] `P1` Replace RSS template metadata (`"Your blog description"`) with site-authentic copy and keep metadata consistent across feed/pages.
- [ ] `P1` Build image ingestion pipeline scripts/process for large personal archive import.
- [x] `P1` Add consistent article taxonomy strategy (categories/tags if adopted) and archive navigation.
- [ ] `P2` Replace newsletter placeholder flow with real provider or clearly mark as non-functional.
- [ ] `P2` Add lightweight CI checks (`lint`, `build`, optional typecheck/audit gate).

## Round Notes (2026-02-22)
- Source audit confirmed the next highest-priority unblocked item was `P0` primary-page cleanup (`projects`, `speaking`, `uses`, `articles` intro copy).
- `P0` MDX archive replacement appears complete with 10 route-based article files under `src/app/articles/*/page.mdx`.
- Placeholder links are still present in Home/About social buttons and the Home resume CTA (`Download CV`).
- Projects page rewrite completed using README-driven copy for real repos and custom SVG logos; `speaking`/Travel was later removed from navigation and replaced with a redirect to `/articles`.

## Round Notes (2026-04-11)
- Repo/docs exploration pass completed to refresh agent handoff quality.
- Confirmed Docker/container workaround restored `/workspace` read/write access.
- Confirmed Git still needs `safe.directory` configured in some sessions before `git status` and diff commands work.
- Replaced `src/app/uses/page.tsx` template content with owner-provided real data covering workstation, gaming rig, personal laptop, development tools, rides, and other equipment.
- Validation after the `uses` page rewrite: `npm run lint` passed; `npm run build` passed.
- Removed `Travel` from header/footer navigation and replaced `src/app/speaking/page.tsx` with a redirect to `/articles`.
- Remaining `P0` primary-page cleanup scope is now centered on `src/app/articles/page.tsx` intro copy.

## Round Notes (2026-04-12)
- User completed local upgrade of `next`, `@next/mdx`, and `eslint-config-next` from `15.5.12` to `15.5.15`.
- Codex verified the resulting installed dependency graph with `npm ls`.
- User confirmed local `npm run lint` and `npm run build` passed after the upgrade.
- User later completed a successful local `npm audit --package-lock-only --json`.
- Current audit baseline after the Next.js upgrade: `14` total vulnerabilities (`8 moderate`, `6 high`, `0 critical`, `0 low`), and `next` no longer appears in the findings.
- Follow-up security task is now narrower: triage and disposition the remaining non-Next dependency findings rather than chase another immediate Next.js patch.
- Removed `Travel` from the header/footer nav, replaced the old `/speaking` content page with a redirect to `/articles`, and validated with `npm run lint` and `npm run build`.
- Rewrote the `Articles` archive intro to match the actual site themes instead of template copy.
- Replaced the RSS feed template description with site-authentic copy and added a visible footer link to `/feed.xml`.
- The site is now in a credible V1 state for deployment; remaining backlog items are post-V1 or secondary polish.

## Round Notes (2026-04-13)
- Added file-based article taxonomy by extending each MDX `article` export with `tags`.
- `src/lib/articles.ts` now normalizes tags and derives the full available tag list dynamically.
- `/articles` now supports URL-driven filtering via `?tag=...`, a datalist-backed filter input, clickable tag chips, and visible per-article tags on both archive cards and article pages.
- Validation after taxonomy implementation: `npm run lint` passed; `npm run build` passed.

## Decision Needed
- None currently.
