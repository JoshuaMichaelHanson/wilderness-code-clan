# Achievements

## Phase 1

The public snapshot contains 29 self-reported university courses (19 Winona State and 10 Boston University) and two degrees. Both CS 399 courses have distinct IDs. The Boston University degree keeps its year-only date, and the Winona State degree has no supplied date. All 11 employer-associated credentials and four teaching candidates still require approval. Public provenance labels describe the source without exposing the private handoff references.

The site uses the Next.js 15 App Router under `src/app`, React 19, strict TypeScript, and Tailwind CSS 4. Phase 2 can use `Container` and the existing system sans typography, zinc and teal palette, and `next-themes` class-based theme. `Header` contains the desktop and mobile navigation, and `Footer` carries a separate link list. Pages export Next.js `Metadata`, and images use local imports and `next/image`. The RSS route discovers articles only. The standard `next build` and `next start` scripts fit the existing GitHub-to-Dokploy deployment. The repository's Dockerfile is for development, and no production service configuration is tracked here.

The GitHub repository is public. The raw handoff is local, ignored by Git, and outside the site's public and runtime directories. Build and deploy from the Git checkout. Keep ongoing imports in a private directory outside the checkout and any Docker build context.

## Phase 2

`/achievements` is statically rendered and uses the curated snapshot for its hero totals, skill map, filterable gallery, academic cards, and timeline. The desktop and mobile header menus and the footer link to it. The full gallery, academic lists, and undated entries use native disclosures. JavaScript enables search, filters, and map selection. On desktop, the Map animation toggle turns marker movement on or off. The map stays static on mobile and when reduced motion is enabled.

The current inventory uses generic category icons. Teaching appears when the public snapshot contains a teaching record. Source links come from the curated snapshot. Provider discovery and approved artwork are later phases.

Run `npm run dev` and open `/achievements` for a local preview. Use the pinned Node and npm versions for verification.

```powershell
npm run test:achievements
npm run lint
npm exec -- tsc --noEmit --incremental false
npm run build
npm run test:achievements:route
```

On 2026-12-10, 10 data tests and two production HTML tests passed, along with lint, typecheck, and the production build. The build emitted the existing Tailwind `@screen lg` warning. Chrome checks at 375, 768, and 1440 CSS px covered light and dark themes, mobile and desktop navigation, combined filters, keyboard disclosures, and motion controls. No hydration warnings appeared. A build scan found no review-only record IDs, titles, or distinct links.

## Add, approve, or revoke a record

1. Copy [`achievements.public.json`](src/lib/achievements/achievements.public.json) to a private directory as the starting manifest. Keep any new or pending records in this manifest or a separate private JSON file using the same `{ "schemaVersion": 1, "records": [...] }` format. Each export uses the full set of manifests as its source of truth. Keep one entry per stable ID across all input files.
2. Give new records `"publication": "review-required"`. Before changing a record to `"public"`, confirm its title, issuer, date precision, and publication permission. Check any credential URL as a logged-out visitor and confirm permission for artwork. Replace private provenance with a public-safe `sourceRef`. Use `self-reported` for claims supplied by the owner, `issuer-link` for an issuer credential link, and `issuer-verified` only after confirming the issuer's record. Both issuer statuses require a verification URL. To revoke a record, set it back to `review-required` or remove it from the manifests.
3. Preview the export and check its addition and removal counts. Run the same command with `--write` to replace the snapshot atomically. Repeat `--input` for additional manifests. Review the full diff after writing, including edits to existing records that keep the same ID.

   ```powershell
   npm run achievements:export -- --input "C:\private\achievements.json"
   npm run achievements:export -- --input "C:\private\achievements.json" --write
   git diff -- src/lib/achievements/achievements.public.json
   npm run test:achievements
   ```

4. Stage the reviewed snapshot and intended project changes. Before committing, check `git diff --cached --name-only` for local imports, review records, or screenshots. Revocation removes a record from the next build. Earlier public commits or caches may still contain it.

The exporter runs locally with the repo's pinned Node 22.12.0 and npm 10.9.0. It validates the input, copies an explicit field list, sorts by stable ID, and retains relationships only between public records. URL validation checks syntax and approved hosts and paths. Confirm authenticity and permission during review. Provider-specific metadata stays in the private manifest. Keep the complete manifest for future exports and run one write at a time.

## Provider status

The site uses the curated academic records. Credly and Pluralsight discovery is scheduled for Phase 3. Coursera credentials and teaching remain pending owner review. Deployment and provider refresh follow the existing manual workflow.
