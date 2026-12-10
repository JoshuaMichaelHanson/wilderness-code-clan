# Joshua M. Hanson Personal Blog

Personal blog built on a customized Tailwind UI + Next.js template. The current V1 goal is to ship a site that feels lived-in: believable archive depth, real project/history details, and safe/repeatable publishing workflows for future article and photo drops.

## Stack

- Next.js App Router
- TypeScript
- MDX route-based articles
- Tailwind CSS v4
- npm with Volta-pinned Node `22.12.0` and npm `10.9.0`

## Local Development

```bash
npm ci
```

Create `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Run the app:

```bash
npm run dev
```

Validation commands:

```bash
npm run build
npm run lint
```

After a production build, run `npm run test:feed` with the same `NEXT_PUBLIC_SITE_URL` in your shell to verify the RSS feed behind an HTTPS proxy.

## Content Model

- Static pages live in `src/app/*/page.tsx`.
- Long-form posts live in `src/app/articles/<slug>/page.mdx`.
- Each article exports an `article` object with `title`, `description`, `author`, and `date`.
- Article aggregation happens in `src/lib/articles.ts`.
- The RSS route in `src/app/feed.xml/route.ts` fetches rendered articles from the local Next.js listener and uses `NEXT_PUBLIC_SITE_URL` for public links.
- Local images are stored under `src/images/`.

## Current Status

- Projects page has already been rewritten with real repositories and links.
- Article archive has been replaced with 10 personal placeholder posts.
- Remaining template-heavy primary content is mostly the intro copy on `articles`.
- Placeholder links still exist on Home/About.

## Repo Docs

- `AGENTS.md`: primary handoff + workflow instructions for future agents
- `BACKLOG.md`: prioritized V1 work queue
- `CURRENT_STATE.md`: concise snapshot of the codebase
- `CONTENT_PLAN.md`: voice, themes, and archive direction
- `IMAGE_PIPELINE.md`: image ingestion conventions
- `SECURITY.md`: security verification log and dependency posture

## Environment Notes

- This repo may open with a dirty working tree. Do not revert unrelated changes.
- In some container sessions, Git commands fail until you run:

```bash
git config --global --add safe.directory /workspace
```

- Container/devbox notes live in `local-codex-docker/`. Recent Docker run updates adding `--security-opt seccomp=unconfined` and `--security-opt apparmor=unconfined` appear to restore Codex read/write behavior inside `/workspace`.
