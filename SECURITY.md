# SECURITY

## Last Updated
- Date (UTC): 2026-12-10
- Scope: critical and high dependency advisory remediation, clean production build, and local runtime checks. See [Dependency remediation](#verification-evidence-dependency-remediation) for the current results.

## Verification Evidence (Round 2)
- Timestamp (UTC): 2026-02-06 06:54:40Z
- Command: `npm ci`
- Result: failed
- Key output: repeated `EAI_AGAIN` DNS failures for `registry.npmjs.org`, then npm exited with `Exit handler never called!` (`/tmp/.npm/_logs/2026-02-06T06_52_52_672Z-debug-0.log`).
- Command: `npm audit --package-lock-only --json`
- Result: failed
- Key output: `request to https://registry.npmjs.org/-/npm/v1/security/audits/quick failed, reason: getaddrinfo EAI_AGAIN registry.npmjs.org`.
- Command: `npm run build`
- Result: failed
- Key output: `sh: 1: next: not found` (dependency install did not complete).
- Command: `npm run lint`
- Result: failed
- Key output: `sh: 1: next: not found` (dependency install did not complete).

## Verification Evidence (Round 3)
- Timestamp (UTC): 2026-02-06 07:13:24Z
- Command: `npm ci`
- Result: passed
- Key output: `added 593 packages` and install completed successfully.
- Command: `npm audit --package-lock-only --json`
- Result: failed (audit findings present, exit code `1`)
- Key output summary: total `33` vulnerabilities (`16 low`, `13 moderate`, `3 high`, `1 critical`).
- Command: `npm run build`
- Result: passed
- Key output: production build completed on Next.js `15.5.6`.
- Command: `npm run lint`
- Result: passed
- Key output: `No ESLint warnings or errors`.
- Command: `npm ls next --depth=0`
- Result: passed
- Key output: resolved app dependency `next@15.5.6`.
- Command: `NPM_CONFIG_CACHE=/tmp/.npm npm view next version`
- Result: passed
- Key output: registry latest reported `16.1.6`.

## Verification Evidence (Round 4 - Critical Next Remediation)
- Timestamp (UTC): 2026-02-06 07:22:40Z
- Command: `NPM_CONFIG_CACHE=/tmp/.npm npm install next@^15.5.12 @next/mdx@^15.5.12 eslint-config-next@^15.5.12`
- Result: passed
- Key output: dependency graph updated, `changed 7 packages`.
- Command: `npm ls next --depth=0`
- Result: passed
- Key output: resolved app dependency `next@15.5.12`.
- Command: `npm ls @next/mdx eslint-config-next --depth=0`
- Result: passed
- Key output: `@next/mdx@15.5.12`, `eslint-config-next@15.5.12`.
- Command: `npm audit --package-lock-only --json`
- Result: failed (audit findings remain, exit code `1`)
- Key output summary: total `32` vulnerabilities (`16 low`, `13 moderate`, `3 high`, `0 critical`).
- Command: `npm run build`
- Result: passed
- Key output: production build completed on Next.js `15.5.12`.
- Command: `npm run lint`
- Result: passed
- Key output: `No ESLint warnings or errors`.

## Verification Evidence (Round 5 - Remaining High Remediation)
- Timestamp (UTC): 2026-02-06 07:35:17Z
- Command: `NPM_CONFIG_CACHE=/tmp/.npm npm install @tailwindcss/postcss@^4.1.18 tailwindcss@^4.1.18`
- Result: passed
- Key output: dependency graph updated (`added 2`, `removed 8`, `changed 14`).
- Command: `npm ls @tailwindcss/postcss @tailwindcss/oxide tar --depth=1`
- Result: passed
- Key output: `@tailwindcss/postcss@4.1.18` and `@tailwindcss/oxide@4.1.18` resolved.
- Command: `npm audit --package-lock-only --json`
- Result: failed (audit findings remain, exit code `1`)
- Key output summary: total `29` vulnerabilities (`16 low`, `13 moderate`, `0 high`, `0 critical`).
- Command: `npm run build`
- Result: passed
- Key output: production build completed on Next.js `15.5.12`.
- Command: `npm run lint`
- Result: passed
- Key output: `No ESLint warnings or errors`.

## Verification Evidence (Round 6 - Documentation Sync)
- Timestamp (UTC): 2026-02-22
- Command: none (documentation-only update)
- Result: `SECURITY.md`, `BACKLOG.md`, and `CURRENT_STATE.md` aligned with current known risk posture.
- Key output summary: dependency status remains the same as Round 5 evidence (`0 high`, `0 critical`, unresolved moderate/low findings pending triage).

## Verification Evidence (Round 7 - Next.js Patch Upgrade)
- Timestamp (UTC): 2026-04-12
- Command: user completed local dependency upgrade outside this Codex session
- Result: version bump applied successfully in repo files
- Key output summary: `package.json` now declares `next@^15.5.15`, `@next/mdx@^15.5.15`, and `eslint-config-next@^15.5.15`.
- Command: `npm ls next @next/mdx eslint-config-next --depth=0`
- Result: passed
- Key output:
  - `next@15.5.15`
  - `@next/mdx@15.5.15`
  - `eslint-config-next@15.5.15`
- Command: `npm run lint`
- Result: passed (user-confirmed local run after upgrade)
- Command: `npm run build`
- Result: passed (user-confirmed local run after upgrade)
- Command: `NPM_CONFIG_CACHE=/tmp/.npm npm audit --package-lock-only --json`
- Result: failed
- Key output: `request to https://registry.npmjs.org/-/npm/v1/security/audits/quick failed, reason: getaddrinfo EAI_AGAIN registry.npmjs.org`
- Log path: `/tmp/.npm/_logs/2026-04-12T20_06_38_095Z-debug-0.log`

## Verification Evidence (Round 8 - Successful Post-Upgrade Audit)
- Timestamp (UTC): 2026-04-12
- Command: `npm audit --package-lock-only --json`
- Result: completed with findings (user-confirmed local run)
- Key output summary: total `14` vulnerabilities (`8 moderate`, `6 high`, `0 critical`, `0 low`).
- Notable detail: `next` does not appear in the current audit findings after the upgrade to `15.5.15`.
- Current findings include packages such as `undici`, `serialize-javascript`, `terser-webpack-plugin`, `minimatch`, `flatted`, `webpack`, `ajv`, `js-yaml`, `mdast-util-to-hast`, and the `@mapbox/rehype-prism` / `refractor` / `prismjs` chain.

## Historical Verification Summary (April 2026)
- Runtime versions are now aligned with repo Volta pins: Node `22.12.0`, npm `10.9.0`.
- Dependency installation, audit, build, and lint commands were all executed in this environment.
- Current resolved Next.js version is now `15.5.15`.
- Tailwind dependency chain now resolves to `@tailwindcss/postcss@4.1.18` and `@tailwindcss/oxide@4.1.18`.
- Existing baseline response hardening in `next.config.mjs` remains in place.

## Historical Findings (through April 2026)

### 1. Remaining npm audit vulnerabilities are moderate/low only (Medium)
- `npm audit --package-lock-only --json` now reports `29` total vulnerabilities with `0 high` and `0 critical`.
- Current remaining set is `16 low` and `13 moderate`.
- Impact: high/critical launch blockers from dependency audit are cleared, but moderate/low items still require triage and risk disposition.

### 2. Critical Next.js advisory set remediated (High, fixed)
- Upgraded `next` from `15.5.6` to `15.5.12`, which is outside the vulnerable advisory ranges reported in prior scan (`<15.5.7`, `<15.5.8`, `<15.5.10`).
- Follow-up lockfile audit no longer reports `next` in vulnerabilities and shows `0 critical`.

### 3. High tar/Tailwind advisory chain remediated (High, fixed)
- Upgraded `@tailwindcss/postcss` from `4.1.11` to `4.1.18` and `tailwindcss` from `4.1.11` to `4.1.18`.
- Follow-up lockfile audit no longer reports high vulnerabilities for `tar`, `@tailwindcss/oxide`, or `@tailwindcss/postcss`.

### 4. Next.js patched forward again after new CVE reports (High, fixed)
- Upgraded `next`, `@next/mdx`, and `eslint-config-next` from `15.5.12` to `15.5.15`.
- This was done to move the app onto a newer patched `15.5.x` release after additional Next.js CVEs were flagged by local tooling.
- Version bump is verified in both `package.json` and installed dependency resolution.

### 5. Remaining audit findings are no longer in Next.js itself (Medium)
- Successful audit output on 2026-04-12 reports `14` remaining vulnerabilities total: `8 moderate`, `6 high`, `0 critical`.
- `next` does not appear in the findings after the upgrade to `15.5.15`.
- The current findings are concentrated in transitive packages including `undici`, `serialize-javascript`, `terser-webpack-plugin`, `minimatch`, `flatted`, `webpack`, `ajv`, `js-yaml`, `mdast-util-to-hast`, and the `@mapbox/rehype-prism` chain.

### 6. Registry/DNS stability is still inconsistent (Info)
- Previous DNS failures (`EAI_AGAIN` for `registry.npmjs.org`) were resolved long enough for installs and upgrades, but audit is still intermittently failing in this environment.
- Current state: install/upgrade activity has worked, `lint` and `build` have worked, but `npm audit --package-lock-only --json` failed again on 2026-04-12 due DNS resolution failure.

### 7. Next.js hardening gaps before Round 1 (Medium, fixed)
- `x-powered-by` header was enabled by default.
- No baseline security headers configured in `next.config.mjs`.

### 8. Secret scanning (Low)
- Ran pattern scan with `rg` for common secret tokens; no obvious credentials found in tracked source files.
- `.env.example` only contains `NEXT_PUBLIC_SITE_URL` placeholder.

## Actions Completed
- Updated `next.config.mjs` to set `poweredByHeader: false`.
- Added baseline response headers for all routes:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- Re-ran security npm command sequence in a network-enabled environment and recorded outcomes.
- Upgraded `next`, `@next/mdx`, and `eslint-config-next` to `15.5.12` to remove known critical Next.js advisories from the audit report.
- Upgraded `next`, `@next/mdx`, and `eslint-config-next` again to `15.5.15` after additional Next.js CVEs were reported by local tooling.
- Upgraded `@tailwindcss/postcss` and `tailwindcss` to `4.1.18` to clear the remaining high advisory chain from `tar`/`oxide`.

## Next Actions Required

1. Triage the 15 moderate findings and identify which affect the production dependency graph.
2. Verify security headers and `NEXT_PUBLIC_SITE_URL` on the Dokploy deployment.

## Next.js Version Notes
- `next`, `@next/mdx`, and `eslint-config-next` declare `^15.5.29` and resolve to `15.5.29`.

## Verification Evidence (Achievements Phase 1)

- On 2026-12-10 UTC, `npm ci`, `npm run lint`, `npm exec -- tsc --noEmit --incremental false`, all six `npm run test:achievements` tests, and `npm run build` passed on Windows using Node 22.12.0 and npm 10.9.0. The build emitted the existing Tailwind `@screen lg` warning from `typography.ts`.
- The live `npm audit --package-lock-only --json` reported **29 findings** (2 critical, 12 high, 15 moderate), including a critical finding for the direct `next` dependency. This result supersedes the historical audit totals above. Phase 1 kept the existing dependency set and lockfile.
- A local production server returned all four headers from `next.config.mjs` without `X-Powered-By`. The homepage advertised `https://wilderness-code-clan.com/feed.xml`, and the feed returned HTTP 200. The Dokploy environment was outside this local verification.
- The repository secret pattern scan found only the documented scan patterns. Review-only IDs, titles, and distinct links were absent from the public snapshot, production build, and public assets. The raw handoff remains ignored and untracked in the local checkout.

## Verification Evidence (Dependency Remediation)

- Upgraded Next.js and its companion packages to `15.5.29`, Sharp to `0.35.6`, and Browserslist to `4.29.6`. Scoped the PostCSS override to Next.js because it declares `8.4.31`. The resulting lockfile resolves PostCSS `8.5.23` for both Next.js and Tailwind.
- Promoted Sharp to a runtime dependency so production-only installs retain its native packages. The Windows-hosted `npm ci --omit=dev --os=linux --cpu=x64 --libc=glibc` check installed Sharp, its libvips package, and the matching Next.js SWC binary.
- The live `npm audit --package-lock-only --json` started at 2 critical, 12 high, and 15 moderate findings and ended at **0 critical, 0 high, and 15 moderate**. The final `--audit-level=high` check exited successfully. npm resolved compatible transitive updates and moved Webpack to a version whose dependency tree drops `serialize-javascript`.
- `npm ci`, `npm run build`, `npm run lint`, `npm exec -- tsc --noEmit --incremental false`, and all six Achievements tests passed with Node 22.12.0 and npm 10.9.0. The existing Tailwind `@screen lg` warning remains.
- Local production checks passed for the homepage, canonical RSS URL, feed, security headers, highlighted MDX, and Sharp image optimization. The image optimizer served the bundled portrait as a 384px WebP.
