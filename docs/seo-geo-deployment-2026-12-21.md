# SEO & GEO Deployment Report — jasonpauledwards.com & beepnado.com (2026-12-21)

- **Repository:** `/home/ray/jasonpauledwards/site` (`origin`: `cuzzaintit321/jason-edwards-portfolio`, branch `rescue-2026-11-23`)
- **Authoritative live roots verified byte-for-byte:**
  - `jasonpauledwards.com` → `/home/ray/jasonpauledwards/site/`
  - `beepnado.com` → `/home/ray/jasonpauledwards/site/beepnado/` *(not `/home/ray/beepnado/public/`)*
- **Status:** Deployed & live-verified (`7/7` portfolio URLs + `56/56` BeepNado URLs HTTP 200; **strict CSP intact, 0 inline `<style>` tags**)
- **Pre-existing production edits preserved:** Updated `Jason-Edwards-*.pdf` resumes, IT/maintenance resume toggle (`© 2027` noted for owner review), `og-image.png`, BeepNado externalized CSS (`bn-guides-v1.css`, `bn-reading-v1.css`), `noindex,follow` on 8 preview tools, and `indexnow/` verification keys (served by Caddyfile).

## Changes Deployed — `jasonpauledwards.com`

1. **Image optimization (originals retained):**
   - `jason-edwards.webp`: **80,754 B** vs 2,669,070 B PNG (**-97.0%**), `width="650" height="1365" fetchpriority="high" decoding="async"`.
   - `og-image-opt.jpg`: **236,074 B** vs 2,460,268 B PNG (**-90.4%**), 1200×630 progressive JPEG with explicit OG dimensions/type.
   - `portfolio-cover-og.jpg`: **142,008 B** vs 1,891,880 B PNG (**-92.5%**), 1200×800 progressive JPEG across all 6 project pages.
2. **Structured data & titles:** Enriched homepage `Person` + `WebSite` JSON-LD (factual `alumniOf`, `knowsAbout`, `sameAs`). Added `CreativeWork` + `BreadcrumbList` JSON-LD to all 6 `/projects/*` pages (previously 0). Expanded short project titles.
3. **Accessibility, sitemap & GEO:** Added `.skip-link` + `#main-content` across all 7 pages, updated `sitemap.xml` `lastmod` to `2026-12-21`, enriched `llms.txt`, and updated Caddy-served `reboot-syndicate-llms.txt`.

## Changes Deployed — `beepnado.com`

1. **CSP-safe accessibility:** Added external `beepnado/static/skip-link.css` (`style-src 'self'` compliant) and skip links across all **56/56** indexed pages. **Zero inline `<style>` or JS added.**
2. **Pricing & Resources:** Fixed `/pricing/` `h1 → h3` heading skip (preserving CSS size via `static/pricing-page.css`), added factual `WebPage` + `SoftwareApplication` offers + `BreadcrumbList` JSON-LD, added OG/Twitter image dims/alt, and added `/resources/` nav link. Added `CollectionPage` + `BreadcrumbList` JSON-LD to `/resources/` and updated `/#pricing` links to `/pricing/`.
3. **Titles, sitemap & GEO:** Shortened `/blog/monitor-website-content-changes/` title (69 → 54 chars), kept the 8 `noindex,follow` preview tool pages out of `sitemap.xml`, updated `lastmod` for the 3 modified URLs, and enriched `llms.txt`.

## Verification Results

- **`jasonpauledwards.com` (7/7 URLs live):** HTTP 200, valid JSON-LD, canonicals, skip-links, optimized assets, resume PDFs & toggle verified.
- **`beepnado.com` (56/56 URLs live):** HTTP 200, strict CSP (`style-src 'self'`) present on all 56 responses, **0 inline `<style>` tags**, valid JSON-LD, skip-links, canonicals, `/pricing/` & `/resources/` verified, `/tools/dns-lookup/` remains `noindex`.

## Notes & Follow-Ups

- Adding security headers (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) on `jasonpauledwards.com` at the Caddy layer is recommended separately.
- **Rollback:** `git revert <commit-hash>` (no container restart required — static Caddy mount).
