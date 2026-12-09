# Java AI Notes（中文说明）

面向 Java / Spring Boot 的 AI 集成教程与实践笔记，配可运行的开源 demo。

目标域名：**https://zhongjiarong.eu.cc** · English: [README.md](README.md)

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
src/components/      Header、Footer、卡片、TOC、广告位
src/layouts/         基础布局、英文/中文文章布局
src/pages/           英文路由：/、/blog/、/projects/、/about/、/privacy/
src/pages/zh/        中文路由：/zh/、/zh/blog/、/zh/projects/、/zh/about/
public/              favicon、OG 图、robots.txt、ads.txt、/tool/ 工具箱镜像
docs/                GitHub 增长计划
```

## 内容规范

- 英文教程在 `/blog/`，中文全文在 `/zh/blog/`。
- 英文文章带中文摘要（`summaryZh`），并链接到中文全文。
- 代码块标语言；注明 Spring AI 版本。
- 草稿用 `draft: true`，不会进入构建和 RSS。

## 部署

1. 推到 GitHub。
2. Cloudflare Pages → 连接 Git → 选择 Astro。
3. Build: `npm run build`；Output: `dist`。
4. 自定义域：`zhongjiarong.eu.cc`。

## AdSense

默认关闭。设置 `PUBLIC_ADSENSE_CLIENT` 和 `PUBLIC_ADSENSE_SLOT`，再替换 `public/ads.txt`。
面向 EEA/UK 流量时，先配置 Google 认证的 CMP 再开广告。

## 相关

- [spring-boot-rag-pgvector](https://github.com/SakuraObjectNotFound/spring-boot-rag-pgvector) — 配套 RAG demo。
- [Java AI Notes](https://zhongjiarong.eu.cc) — 线上站点。
- [浏览器工具箱](https://zhongjiarong.eu.cc/tool/) — JSON、Cron、JWT、编码、时间、文本、密码和图片工具。
