# Sakura Site

The source for Java AI Notes, the Reading Room, a browser toolbox, and Sakura Arcade.

The [AI Desk](https://zhongjiarong.eu.cc/ai/) includes AI Intelligence, the AI Glossary, the AI Pink Book, the AI Practice Lab, Role Skills and practical guides. The intelligence archive groups original articles by event month. Research and announcements, historical model records and software releases have separate filters. The lab runs in the browser and role checklists are stored on the reader’s device.

Site: **https://zhongjiarong.eu.cc** · 中文说明: [README.zh-CN.md](README.zh-CN.md)

## Stack

- Astro 5 + Markdown content collections
- Plain CSS, no client framework
- Cloudflare Workers Static Assets
- Optional Google AdSense

## Quick start

```bash
npm install
npm run dev
npm run build
```

## Structure

```text
src/content/blog/     English articles (Markdown)
src/content/blog-zh/  Full Chinese versions (same slugs)
src/content/reading/ English reading selections (Markdown)
src/content/reading-zh/ Chinese reading selections (Markdown)
src/components/       header, footer, cards, TOC, ad slot
src/layouts/          base, post, Chinese post, and Reading Room layouts
src/pages/            Main site routes and /play/ game pages
src/pages/zh/         Chinese routes: /zh/, /zh/blog/, /zh/reading/, /zh/projects/, /zh/about/
src/data/arcade.mjs   Game catalog and instructions
public/tool/          Toolbox pages and browser utilities
public/play/          Game scripts, styles, and the original two game pages
public/               Favicon, OG image, robots.txt, and ads.txt
docs/                 GitHub growth plan + review report
scripts/              review metrics
.claude/skills/       humanizer, content-seo, technical-tutorial-review
```

## Content

- English tutorials at `/blog/`; full Chinese versions at `/zh/blog/`.
- English posts include a short Chinese summary (`summaryZh`) and a link to the full Chinese post.
- Code fences with a language; note the Spring AI version.
- Drafts: `draft: true` (excluded from build and RSS).
- Reading Room selections have separate English and Chinese pages. Each page ends with a reflection and a question.
- Modern literary guides link to publication information, excerpts or authorized previews. Public-domain literature includes the complete source text and a fresh English translation.

## Review

Project skills live in `.claude/skills/`:

- `technical-tutorial-review` — accuracy, structure, EN/ZH consistency, pre-publish gate.
- `humanizer` — remove AI writing tells.
- `content-seo` — search intent, keyphrase, E-E-A-T, internal links.

Run the metrics script and rebuild before publishing:

```bash
python -I scripts/review_articles.py
npm run build
```

## Deploy

Cloudflare Workers serves the site at `zhongjiarong.eu.cc`. The Worker routes community requests to GCP through a private VPC Service.

Run `npm run deploy:workers` to build and publish. GitHub Actions checks the build. Workers Builds can use `npm run build` as the build command and `npx --yes wrangler@4.172.1 deploy --config wrangler.workers.jsonc` as the deploy command.

Set `PUBLIC_SITE_URL` to the canonical HTTPS origin when building for another domain.

The forum and article comments share the community API. See the [GCP service and moderation guide](backend/community/README.md).

## AdSense

Off by default. Set `PUBLIC_ADSENSE_CLIENT` and `PUBLIC_ADSENSE_SLOT`, then replace
`public/ads.txt`. For EEA/UK traffic, configure a certified CMP before enabling ads.

## Related

- [spring-boot-rag-pgvector](https://github.com/SakuraObjectNotFound/spring-boot-rag-pgvector) — companion RAG demo.
- [Java AI Notes](https://zhongjiarong.eu.cc) — the live site.
- [Toolbox](https://zhongjiarong.eu.cc/tool/) — browser-local developer and media tools.
- [Sakura Arcade](https://zhongjiarong.eu.cc/play/) — 32 browser games across five categories. Favorites, recent games, and supported scores stay in the browser.

Add a game by registering its ID, category, and instructions in `src/data/arcade.mjs`, then mapping that ID to a round function in `public/play/assets/arcade/`. The player resets the round when the user restarts the game.
