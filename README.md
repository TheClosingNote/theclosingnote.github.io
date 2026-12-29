# theclosingnote.github.io

Static site for **The Closing Note.** — free finance calculators, Excel templates and finance
guides for month-end close, financial modeling, lease accounting and hospitality reporting.

- `/` — brand hub: three browser-based calculators (cash runway, break-even, budget variance),
  ten-product template catalogue with direct Gumroad, Payhip and Etsy links, free starter kit and
  guide index.
- `/premium-templates/` — ten SKUs ($0 → $9 → $19 → $29 → $39 → $49 → $59 → $65 → $129), with
  per-listing links, storefront buttons for Gumroad, Payhip, Etsy and Kmong, and UTM tags
  (`utm_campaign=next_step_<key>`). The All-Access bundle
  leads as the best-value card; the month-end close and global HQ cards carry click-to-play
  walkthrough posters that load nothing from YouTube until the visitor presses play.
- `/finance-resources/` — the six long-form guides.
- `/guides/` — six published guides, kept at their original URLs with Article + BreadcrumbList
  + FAQPage JSON-LD.
- `/privacy.html` — permanent redirect to `/privacy-policy/` (the old published URL).
- `sitemap.xml`, `robots.txt`, `404.html`, `googlec145b558d3303b60.html` (Search Console
  verification), `assets/` (stylesheet, OG images, logo, favicons).

All calculator logic runs in the browser; there are no cookies, no advertising trackers and no
webfonts. Cookieless page-view and funnel analytics are collected by Umami Cloud, scoped to
`theclosingnote.github.io` with `data-domains`. `.nojekyll` is present so GitHub Pages serves the `_astro/` assets.

## Deploying

Published as a GitHub Pages **user site** at https://theclosingnote.github.io/ from the `main`
branch, root folder, of this repository (owner `TheClosingNote`, repository
`theclosingnote.github.io`).

Content is generated from the `finance-portal-v1/` Astro project in the
`TheClosingNote/Closeflow-Studio` repository:

```bash
cd finance-portal-v1
pnpm install --frozen-lockfile
SITE_URL=https://theclosingnote.github.io pnpm verify   # test + check + build + verify-build
```

Then copy everything inside `dist/` (including `.nojekyll`) over this repository's root,
commit and push to `main`. GitHub Pages rebuilds automatically; `gh api repos/TheClosingNote/theclosingnote.github.io/pages`
reports `status: built` when the new build is live.
