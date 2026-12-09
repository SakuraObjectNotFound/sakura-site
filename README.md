# Java AI Notes

Practical AI integration for Java and Spring Boot — tutorials, field notes, and small
open-source experiments.

This is an Astro static site designed for **Cloudflare Pages**. It ships with:

- Markdown content collections and a blog layout with TOC and code copy buttons
- RSS, sitemap, canonical URLs, Open Graph metadata, and JSON-LD
- A projects page for open-source repos
- An optional Google AdSense slot (disabled until configured)
- Light/dark theme and responsive layout
- No client framework, no database, no server runtime

## Quick start

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

The build output is in `dist/`.

## Project structure

```text
src/
  components/       Header, Footer, PostCard, TOC, AdSlot
  content/blog/     Markdown articles
  data/projects.ts  Open-source project metadata
  layouts/          BaseLayout, PostLayout
  pages/            Routes: /, /blog/, /blog/[slug]/, /projects/, /about/, /privacy/, /rss.xml
  styles/           Global CSS and design tokens
  consts.ts         Site title, author, GitHub, email
  content.config.ts Content collection schema
public/
  favicon.svg
  og-default.png
  robots.txt
  ads.txt
```

## Before publishing

Replace these placeholders:

1. `src/consts.ts` — `AUTHOR`, `EMAIL`; GitHub is set to `SakuraObjectNotFound`.
2. `astro.config.mjs` — site is set to `https://zhongjiarong.eu.cc`; update if the domain changes.
3. `public/robots.txt` — sitemap URL if the domain changes.
4. `src/content/blog/*` — review the code against the Spring AI version you actually use.
   The seed articles target Spring Boot 3.5 + Spring AI 1.0; APIs move quickly.
5. `src/pages/privacy.astro` — review the policy for your jurisdiction and providers.

## Deploy to Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare Pages, connect the repository.
3. Framework preset: **Astro**.
4. Build command: `npm run build`.
5. Build output directory: `dist`.
6. Add your custom domain under **Custom domains**.

Cloudflare Pages allows commercial use on the free plan. Do not use Vercel Hobby for an
AdSense site; it is restricted to non-commercial use.

## AdSense

Ads are off by default. After your site is approved:

1. Create a `.env` file locally (or set the variables in the Pages build settings):

   ```bash
   PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
   PUBLIC_ADSENSE_SLOT=1234567890
   ```

2. Replace `public/ads.txt` with your publisher line:

   ```text
   google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
   ```

3. Redeploy.

The `AdSlot` component is already in the article layout. Do not click your own ads. For
EEA/UK traffic, Google requires a certified consent management platform (CMP) before ads
are served; add one before enabling ads for those regions.

AdSense is a secondary goal here: the site exists to publish useful work, build a personal
brand, and point readers to open-source code. Ads should cover hosting, not drive the content.

## GitHub plan

See [`docs/github-growth.md`](docs/github-growth.md) for the 90-day plan. Use the site and the
repositories as one system:

- Each tutorial should point to a runnable repository when possible.
- Each repository should have a README with a quick start, a screenshot or GIF, and a link
  back to the relevant article.
- Keep one canonical example per topic: RAG, tool calling, streaming, WeChat backend.
- Add a license, CI (build/test), and a short changelog.
- Do not buy stars or followers. A small number of real users is worth more than a large
  number of fake ones.

## SEO checklist for each article

- One clear topic and a specific title.
- Description under 300 characters, written as a search result.
- At least one first-hand detail: a bug, a measurement, a trade-off, or code from a real project.
- Internal links to related articles.
- Code fences with a language tag.
- Update `pubDate` and `updatedDate` when the article changes materially.
- Run `npm run build` and check the rendered page before publishing.
