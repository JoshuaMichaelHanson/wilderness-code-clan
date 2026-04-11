# SECURITY

## Last Updated
- Date: 2026-02-22
- Scope: dependency posture, Next.js version review, obvious app misconfig checks, and documentation sync.
- Last command-based verification run: 2026-02-06 (no new security commands were executed on 2026-02-22).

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

## What Was Verified
- Runtime versions are now aligned with repo Volta pins: Node `22.12.0`, npm `10.9.0`.
- Dependency installation, audit, build, and lint commands were all executed in this environment.
- Current resolved Next.js version (`15.5.12`) and current registry latest (`16.1.6`) were checked.
- Tailwind dependency chain now resolves to `@tailwindcss/postcss@4.1.18` and `@tailwindcss/oxide@4.1.18`.
- Existing baseline response hardening in `next.config.mjs` remains in place.

## Findings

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

### 4. Round 2 network blocker is resolved (Info)
- Previous DNS failures (`EAI_AGAIN` for `registry.npmjs.org`) are no longer blocking npm operations.
- Install, audit, build, and lint now run successfully in this environment (audit still exits non-zero due findings).

### 5. Next.js hardening gaps before Round 1 (Medium, fixed)
- `x-powered-by` header was enabled by default.
- No baseline security headers configured in `next.config.mjs`.

### 6. Secret scanning (Low)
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
- Upgraded `@tailwindcss/postcss` and `tailwindcss` to `4.1.18` to clear the remaining high advisory chain from `tar`/`oxide`.

## Next Actions Required
1. Triage the remaining moderate/low `npm audit` items and document risk acceptance or deferred remediation.
2. Re-run `npm audit --package-lock-only --json` after any additional dependency updates and record delta.
3. Execute the secret scan command again as final pre-release evidence:
   - `rg -n "(API_KEY|SECRET|TOKEN|PASSWORD|PRIVATE_KEY|BEGIN RSA|BEGIN OPENSSH|AKIA)" -g'!*package-lock.json' .`
4. Verify security headers from `next.config.mjs` in production HTTP responses.
5. Confirm `NEXT_PUBLIC_SITE_URL` is set to canonical HTTPS domain in deploy environment.

## Next.js Version Notes
- Declared range: `^15.5.12` in `package.json`.
- Lockfile currently resolves `next` to `15.5.12` (`npm ls next --depth=0`).
- npm registry latest is `16.1.6` as of 2026-02-06 (`NPM_CONFIG_CACHE=/tmp/.npm npm view next version`).
