# Java AI Notes（中文说明）

面向 Java / Spring Boot 的 AI 集成教程与实践笔记，配可运行的开源 demo。

站点地址：**https://sakura-site-5it.pages.dev** · English: [README.md](README.md)

## 技术栈

- Astro 5 + Markdown content collections
- 纯 CSS，无客户端框架
- Cloudflare Pages（静态托管）
- 可选 Google AdSense

## 本地运行

```bash
npm install
npm run dev
npm run build
```

## 目录

```text
src/content/blog/    英文文章（Markdown）
src/content/blog-zh/ 中文全文（与英文同 slug）
src/content/reading/ 英文阅读选篇（Markdown）
src/content/reading-zh/ 中文阅读选篇（Markdown）
src/components/      Header、Footer、卡片、TOC、广告位
src/layouts/         基础布局、英文/中文文章布局、阅读室布局
src/pages/           英文路由：/、/blog/、/reading/、/projects/、/about/、/privacy/
src/pages/zh/        中文路由：/zh/、/zh/blog/、/zh/reading/、/zh/projects/、/zh/about/
public/              favicon、OG 图、robots.txt、ads.txt、/tool/ 工具箱镜像
docs/                GitHub 增长计划
```

## 内容规范

- 英文教程在 `/blog/`，中文全文在 `/zh/blog/`。
- 英文文章带中文摘要（`summaryZh`），并链接到中文全文。
- 代码块标语言；注明 Spring AI 版本。
- 草稿用 `draft: true`，不会进入构建和 RSS。
- 阅读室在 `/reading/` 与 `/zh/reading/`，使用同域下的独立品牌，按四类整理 16 篇原创正文。浏览器会记住所选语言，每个页面只呈现对应语言；读后有感和思考放在正文末尾。
- 现代文学条目提供原创导读和原作出处；公版寓言附原文与英文新译。

## 部署

1. 推到 GitHub。
2. 运行 `npm run build`，再执行 `npx wrangler pages deploy dist --project-name sakura-site --branch main`。
3. 部署到其他域名时，在构建前把 `PUBLIC_SITE_URL` 设为对应的 HTTPS 站点地址。

## AdSense

默认关闭。设置 `PUBLIC_ADSENSE_CLIENT` 和 `PUBLIC_ADSENSE_SLOT`，再替换 `public/ads.txt`。
面向 EEA/UK 流量时，先配置 Google 认证的 CMP 再开广告。

## 相关

- [spring-boot-rag-pgvector](https://github.com/SakuraObjectNotFound/spring-boot-rag-pgvector) — 配套 RAG demo。
- [Java AI Notes](https://sakura-site-5it.pages.dev) — 线上站点。
- [浏览器工具箱](https://sakura-site-5it.pages.dev/tool/) — JSON、Cron、JWT、编码与 SHA-256、时间戳、文本、UUID/密码、正则和图片工具。
- [小游戏](https://sakura-site-5it.pages.dev/play/) — 2048 与扫雷。
