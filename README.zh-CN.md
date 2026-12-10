# Sakura Site（中文说明）

主站统一发布 Java AI 教程、阅读室、浏览器工具箱和 Sakura 游戏厅。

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
src/pages/           主站路由与 /play/ 游戏页面
src/pages/zh/        中文路由：/zh/、/zh/blog/、/zh/reading/、/zh/projects/、/zh/about/
src/data/arcade.mjs  游戏目录、分类与玩法说明
public/tool/         工具箱页面和浏览器工具
public/play/         游戏脚本、样式和原有两款游戏
public/              favicon、OG 图、robots.txt、ads.txt
docs/                GitHub 增长计划
```

## 内容规范

- 英文教程在 `/blog/`，中文全文在 `/zh/blog/`。
- 英文文章带中文摘要（`summaryZh`），并链接到中文全文。
- 代码块标语言；注明 Spring AI 版本。
- 草稿用 `draft: true`，不会进入构建和 RSS。
- 阅读室按四类整理 16 篇选读，中英文页面独立。正文末尾依次是读后有感和思考。
- 现代文学条目提供原创导读和原作出处；公版寓言附原文与英文新译。

## 部署

GitHub 的 `main` 分支更新后，Cloudflare Pages 项目 `sakura-site` 会运行 `npm run build`，并发布 `dist` 目录。

手动发布时，先运行 `npm run build`，再运行 `npx wrangler pages deploy dist --project-name sakura-site --branch main`。部署到其他域名时，在构建前把 `PUBLIC_SITE_URL` 设为对应的 HTTPS 站点地址。

论坛和文章评论共用一套社区 API。部署和审核步骤见 [GCP 社区服务说明](backend/community/README.md)。

## AdSense

默认关闭。设置 `PUBLIC_ADSENSE_CLIENT` 和 `PUBLIC_ADSENSE_SLOT`，再替换 `public/ads.txt`。
面向 EEA/UK 流量时，先配置 Google 认证的 CMP 再开广告。

## 相关

- [spring-boot-rag-pgvector](https://github.com/SakuraObjectNotFound/spring-boot-rag-pgvector) — 配套 RAG demo。
- [Java AI Notes](https://sakura-site-5it.pages.dev) — 线上站点。
- [浏览器工具箱](https://sakura-site-5it.pages.dev/tool/) — JSON、Cron、JWT、编码与 SHA-256、时间戳、文本、UUID/密码、正则和图片工具。
- [Sakura 游戏厅](https://sakura-site-5it.pages.dev/play/) — 五类共 32 款游戏。收藏、最近玩过和部分游戏的最高分保存在当前浏览器。

新增游戏时，在 `src/data/arcade.mjs` 登记游戏、分类和玩法，再在 `public/play/assets/arcade/` 对应分类中实现并注册它的开局函数。点击重新开始时，游戏页会结束上一局计时并重置画面。
