# Achievements

## Phase 1

Phase 1 started with 29 self-reported university courses (19 Winona State and 10 Boston University) and two degrees. Both CS 399 courses have distinct IDs. The Boston University degree keeps its year-only date, and the Winona State degree has no supplied date. All 11 employer-associated credentials and four teaching candidates still require approval. Public provenance labels describe the source without exposing the private handoff references.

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

## Phase 3 provider discovery

Both providers use manual publishing. The December 10, 2026 checks used bounded unauthenticated requests and recorded HTTP metadata. No provider inventory was collected.

| Provider | URL checked | Observation | Publishing route |
| --- | --- | --- | --- |
| Credly | `https://www.credly.com/users/josh-hanson.d5bbb1b2/badges.json` | HEAD returned `200 application/json`. Credly documents authenticated issuer integrations and restricts automated access to the service. The candidate is undocumented as a public inventory API, and the body and schema were left uninspected. | Copy the individual badge's Public Link from Credly's Share menu. [Issuer authentication](https://credlyissuer.zendesk.com/hc/en-us/articles/34220550685851-OAuth-for-authorization) · [User terms](https://info.credly.com/user-terms-of-service) · [Public link instructions](https://support.credly.com/hc/en-us/articles/360041543152-Can-I-attach-my-badge-to-my-email-signature) |
| Credly profile | `https://www.credly.com/users/josh-hanson.d5bbb1b2/badges/credly` | HEAD returned `200 text/html`. | Use a shareable profile URL as an optional `referenceUrl`. [Profile sharing](https://support.credly.com/hc/en-us/articles/360039852511-How-do-I-share-my-profile) |
| Pluralsight | `https://app.pluralsight.com/profile/JeepinJ` | HEAD returned `405`. A bounded GET returned `200 text/html` and discarded the body. The developer portal describes keyed plan APIs. The site's robots rules block general crawlers, and its terms restrict automated access. | Use the profile as an optional `referenceUrl` after checking its public visibility. Use the Trophy case or course completion certificate for owner-reviewed metadata. [Profile settings](https://help.pluralsight.com/hc/en-us/articles/24426448258964-Profile) · [Developer portal](https://developer.pluralsight.com/) · [Terms](https://www.pluralsight.com/content/pluralsight/en/terms.html) |

### Stage credentials offline

Create a private JSON manifest with `schemaVersion: 1` and `records`. For each entry, supply a stable `id`, `title`, actual `issuer`, `source`, credential `type`, `skills` array, and public-safe `sourceRef`. Use `platform` when the platform differs from the issuer. Use `badge` for an earned badge and `course-certificate` for a course completion certificate. Keep the precision of each supplied date and leave missing fields blank by omitting them. Keep original certificates and screenshots in private storage.

- **Credly**. Use the badge's individual Public Link as `verificationUrl` after opening it while signed out. Set `verificationStatus` to `issuer-link` when it points to the individual credential and reserve `issuer-verified` for explicit confirmation of the issuer record. Use `source: "credly"` with the actual issuer.
- **Pluralsight**. For a public individual badge share link, use `verificationUrl` and `verificationStatus: "issuer-link"` after checking that the page shows the achievement when signed out. For metadata from a downloaded completion certificate, use `verificationStatus: "self-reported"`. Use `source: "pluralsight"` and add the public profile as an optional `referenceUrl`. [Badge sharing](https://help.pluralsight.com/hc/en-us/articles/24418763671060-Badges) · [Completion certificates](https://help.pluralsight.com/hc/en-us/articles/24418760491924-Certificate-of-completion)

Run the staging command with a new output file in an existing private directory outside the checkout. The command validates fields and URLs, rejects duplicate IDs and credential URLs, and marks every staged row `review-required`. `featured` defaults to `false` and `verificationStatus` defaults to `self-reported`.

```powershell
npm run achievements:stage -- --input "C:\private\new-credentials.json" --output "C:\private\provider-review.json"
npm run achievements:export -- --input "C:\private\achievements.json" --input "C:\private\provider-review.json"
```

After approving selected staged rows, run the same export with `--write` and review the public diff. Use each stable ID once across your manifests. If a badge is already present, edit its existing row and retain its ID. Coursera credentials and teaching remain pending owner review.

The first owner-approved provider batch added one Google Cloud certification, four Google Cloud skill badges, and two Pluralsight badges to the public snapshot.

### Phase 3 verification

The 14 data tests, two production route tests, lint, typecheck, and `npm run build` passed with the pinned Node and npm versions. A local CLI check verified that staging protects existing review files, rejects output inside the checkout, and keeps the export preview at 31 public records while a staged fixture awaits approval. A separate `--write` check published an approved fixture in a temporary copy.

## Phase 4 release operations

The manual release uses the approved JSON snapshot in Git as its source of truth. `next build` bundles that snapshot into `/achievements`, so each refresh or revocation takes effect on the next successful deployment. Keep private manifests, original credentials, and any backups outside the checkout and deployment context. The repo has no production volume configuration, and both providers use the manual workflow. Scheduled refresh would require a supported source and owner approval for its storage and schedule.

### Release through GitHub and Dokploy

1. Recheck the affected links and expiry dates, then stage, approve, and export the batch as described above. Review the snapshot diff, including counts and changes to existing IDs. Record the last successful deployment commit so you have a known good snapshot to compare against.
2. From the checkout you intend to deploy, run the [security checklist](AGENTS.md#security-checklist) and the offline Achievements tests. Keep `NEXT_PUBLIC_SITE_URL` set to the canonical HTTPS origin for the production build.

   ```powershell
   npm run test:achievements
   npm run lint
   npm run build
   npm run test:achievements:route
   ```

3. Stage the intended public files and check `git diff --cached --name-only` before committing. Push the reviewed commit to the branch configured for the Dokploy application and confirm that commit in the deployment log. GitHub auto-deploy follows the branch selected in Dokploy. [Dokploy GitHub deployments](https://docs.dokploy.com/docs/core/github)
4. After the build finishes, run the deployed check from the same release checkout. It compares the public record count, titles, issuers, dates, and links. It also checks homepage and Achievements navigation, response headers, and the canonical RSS link. It exits nonzero on HTTP errors or mismatches. Use the deployment log to distinguish a build failure or stale deployed commit from a page regression.

   ```powershell
   npm run test:achievements:route -- --url https://wilderness-code-clan.com
   ```

   The default route test reads the local build artifacts. With `--url`, it sends two bounded GET requests to the specified HTTPS origin or HTTP localhost. For a local production run, `npm run start` serves the build for `--url http://localhost:3000`. To check canonical RSS metadata against a different host, set `NEXT_PUBLIC_SITE_URL` when you run the check.

### Revoke or roll back

- **Revoke one credential.** Set its private manifest back to `review-required`, export with the complete manifest set, and confirm the removal in the diff. Run the release checks and redeploy. For permissions withdrawals, look for copies in earlier public commits and retained caches.
- **Undo a bad snapshot.** Compare the current snapshot with the last good deployment commit. Restore the snapshot from that commit into a clean worktree, check that its records are still approved, then commit the correction and redeploy through the same branch. Recheck the new release with the deployed command above. This keeps unrelated fixes in the release branch.
- **Recover from a broken application release.** If the Dokploy app already has registry-backed rollback configured, restore the appropriate prior deployment. Reconcile the Git branch with the intended version before the next deployment and rerun the HTTP checks. [Dokploy rollback modes](https://docs.dokploy.com/docs/core/applications/rollbacks)

### Phase 4 verification

The production build, lint, and all 17 Achievements tests passed. The deployed check passed against a local production process and rejected a fixture with a stale title and the same record count. The public `/achievements` URL returned HTTP 404 during verification. Rerun the deployed check after the release is live.
