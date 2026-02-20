# IMAGE_PIPELINE

## Goal
Ingest thousands of personal photos into the blog in a repeatable way with good performance and no broken links.

## Storage Strategy (Current + Target)
- Current: static imports from `src/images/` and per-article local assets under `src/app/articles/<slug>/`.
- Target for V1: keep static imports for featured/home assets; place article galleries under `public/images/articles/<slug>/` with predictable naming.

## Recommended Folder Convention
- `public/images/articles/<slug>/hero.jpg`
- `public/images/articles/<slug>/gallery-01.jpg`
- `public/images/articles/<slug>/gallery-02.jpg`
- `src/images/photos/` reserved for homepage/about curated images.

## Ingestion Workflow
1. Select source set from archive into a dated intake folder outside repo.
2. Cull and rename by article slug + sequence.
3. Resize/compress to web-friendly dimensions before commit.
4. Add alt text notes alongside article draft.
5. Commit images and article in one PR/round.

## Performance Guardrails
- Hero images: target <= 300 KB where possible.
- In-article images: target <= 250 KB each unless quality loss is unacceptable.
- Use `next/image` for rendered images unless there is a clear reason not to.
- Always provide meaningful `alt` text (empty only for purely decorative images).

## Validation
- Verify no 404s by visiting each article and checking Network panel.
- Check mobile and desktop rendering for layout shifts.
- Re-run `npm run build` after large image batches.
