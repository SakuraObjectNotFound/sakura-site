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
src/content/blog/   articles (Markdown)
src/components/     header, footer, cards, TOC, ad slot
src/layouts/        base + post layout
src/pages/          routes: /, /blog/, /projects/, /about/, /privacy/, /rss.xml
public/             favicon, OG image, robots.txt, ads.txt
docs/               GitHub growth plan
```

## Content

- English tutorials, one concrete problem per post.
- Short Chinese summary in each post (`summaryZh` frontmatter).
- Code fences with a language; note the Spring AI version.
- Drafts: `draft: true` (excluded from build and RSS).

## Deploy

1. Push this repository to GitHub.
2. Cloudflare Pages → Connect to Git → Astro.
3. Build: `npm run build`; output: `dist`.
4. Custom domain: `zhongjiarong.eu.cc`.

## AdSense

Off by default. Set `PUBLIC_ADSENSE_CLIENT` and `PUBLIC_ADSENSE_SLOT`, then replace
`public/ads.txt`. For EEA/UK traffic, configure a certified CMP before enabling ads.

## Related

- [spring-boot-rag-pgvector](../../repos/spring-boot-rag-pgvector) — companion RAG demo.
- [gcp-service](../../README.md) — personal infra/reading workspace.
