# AI Creator Labs — Learning Portal

Static site (HTML + CSS + JavaScript, no build step) for Home, Resources, Knowledges, Articles and unified Search.

## Local preview
`python3 -m http.server 8766 --bind 127.0.0.1`
Open http://127.0.0.1:8766/. The design-system catalog is at /design-system.html.

## Shared design system
See [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md). The site and catalog import the same tokens, component styles, catalogue data and renderer. Keep them together when deploying. Changes to shared components must be applied in the shared source, not independently pasted into each page.

## Data and publishing
- `content-data.js`: source of resources, video records, article metadata and category palette.
- Existing video IDs point to their own YouTube URLs; missing IDs and skill links are intentionally unavailable. Article previews are not complete articles.
- Stats reflect actual catalogue counts. Testimonials are explicitly demo examples, not confirmed customer quotes; do not represent them as genuine. Sort lists are editorial/demo order, not analytics-backed popularity.
- Login integration, article URLs/text, skill links, verified durations/levels and testimonial/statistical evidence remain to be supplied by ACL. Existing images are preserved.
- Hash navigation supports #resources, #knowledges, #articles and #search/QUERY.
- No production push before explicit approval.

## Client handoff

Panduan pengisian konten untuk tim ACL: [CONTENT-HANDOFF.md](CONTENT-HANDOFF.md). Tim ACL dapat mengganti data contoh di repository; data yang memerlukan integrasi (artikel lengkap, login, analytics) dijelaskan terpisah. Tidak perlu mengubah design system hanya untuk mengisi konten.
