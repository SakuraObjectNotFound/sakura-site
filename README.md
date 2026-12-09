# Java AI Notes

Practical AI integration for Java and Spring Boot — tutorials, field notes, and small
open-source demos.

Target domain: **https://zhongjiarong.eu.cc** · 中文说明: [README.zh-CN.md](README.zh-CN.md)

## Stack

- Astro 5 + Markdown content collections
- Plain CSS, no client framework
- Cloudflare Pages (static)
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
src/components/       header, footer, cards, TOC, ad slot
src/layouts/          base, post, Chinese post layouts
src/pages/            English routes: /, /blog/, /projects/, /about/, /privacy/
src/pages/zh/         Chinese routes: /zh/, /zh/blog/, /zh/projects/, /zh/about/
public/               favicon, OG image, robots.txt, ads.txt, mirrored toolbox at /tool/
docs/                 GitHub growth plan + review report
scripts/              review metrics
.claude/skills/       humanizer, content-seo, technical-tutorial-review
```

## Content

- English tutorials at `/blog/`; full Chinese versions at `/zh/blog/`.
- English posts include a short Chinese summary (`summaryZh`) and a link to the full Chinese post.
- Code fences with a language; note the Spring AI version.
- Drafts: `draft: true` (excluded from build and RSS).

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

1. Push this repository to GitHub.
2. Cloudflare Pages → Connect to Git → Astro.
3. Build: `npm run build`; output: `dist`.
4. Custom domain: `zhongjiarong.eu.cc`.

## AdSense

Off by default. Set `PUBLIC_ADSENSE_CLIENT` and `PUBLIC_ADSENSE_SLOT`, then replace
`public/ads.txt`. For EEA/UK traffic, configure a certified CMP before enabling ads.

## Related

- [spring-boot-rag-pgvector](https://github.com/SakuraObjectNotFound/spring-boot-rag-pgvector) — companion RAG demo.
- [Java AI Notes](https://zhongjiarong.eu.cc) — the live site.
- [Toolbox](https://zhongjiarong.eu.cc/tool/) — browser-local developer and media tools.
