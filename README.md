# UI Standards Library

**Live: https://ui.ayushjaipuriyar.com** · **Repo: https://github.com/ayushjaipuriyar/ui-standards-library**

A static documentation site publishing a design-guidelines research library: 9 organisation documents, a 15-volume master handbook, reference handbooks and raw extraction appendices. Built with [Astro](https://astro.build) + [Starlight](https://starlight.astro.build), deployed to Cloudflare Workers static assets.

## Requirements

- Node 20+ (developed on Node 26, CI uses 22)
- npm
- A Cloudflare account and Wrangler (`npx wrangler` works out of the box)

## Content

Content is not edited here: it is copied from the research library and given Starlight frontmatter by `scripts/sync-content.mjs`.

```sh
# default source: ../seabuddy/docs/research/design-systems
npm run sync:content

# or point at any copy of the library
CONTENT_SOURCE=/path/to/design-systems npm run sync:content
```

Mapping: `README` → Overview · `02-master-handbook/*` → Handbook · `01-organisation-research/*.md` → Organisations · numbered documents → Reference · `01-organisation-research/raw/*` → Appendix.

## Local development

```sh
npm install
npm run sync:content
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview
```

## Deploy

```sh
npm run build
npx wrangler deploy
```

The first deploy prints the live `*.workers.dev` URL. `wrangler.jsonc` holds the Worker name and asset directory.

### Custom domain

The site is served at `ui.ayushjaipuriyar.com` via a `custom_domain` route in `wrangler.jsonc`. The zone must be on the same Cloudflare account. To change it, edit the route pattern, set `SITE_URL`, and redeploy.

## GitHub Actions

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. It needs:

- Repository secret `CLOUDFLARE_API_TOKEN` (Workers Scripts: Edit + account access)
- Repository secret `CLOUDFLARE_ACCOUNT_ID`
- Optional repository variable `SITE_URL` (canonical URL; defaults to the workers.dev URL in `astro.config.mjs`)

Also commit the content the site builds from: either the synced `src/content/docs/` output or a copy of the library at `content/design-systems/` (the workflow syncs from there when present).

## Structure

```
astro.config.mjs        site URL, sidebar, integrations
scripts/sync-content.mjs content pipeline
src/content/docs/       synced pages + hand-written index.mdx
src/styles/custom.css   theme overrides
wrangler.jsonc          deployment config
.github/workflows/      CI deploy
```
