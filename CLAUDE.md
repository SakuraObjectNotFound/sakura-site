# objectnotfound 项目约定

## 定位

主站包含技术文章、AI 专栏、阅读室、论坛、工具箱和游戏厅。开源项目从首页、关于页和页脚进入。技术教程面向 Java 后端工程师，并注明示例的框架版本与验证范围。

目标优先级：

1. 分享可复用的教程与经验，建立个人技术品牌。
2. 开源配套 demo，给 GitHub 导流。
3. AdSense 只用于覆盖域名/服务器成本，不作为主要收入。

## 技术栈

- Astro 7 + Node.js 24 + Markdown content collections
- 纯 CSS（无 Tailwind、无客户端框架）
- Cloudflare Workers Static Assets
- 可选 Google AdSense（环境变量控制）
- GCP 的 Python 服务和 SQLite 保存账号、论坛、评论与阅读档案。静态站由 Cloudflare Workers 提供。

## 目录约定

- `src/content/blog/`：英文文章，一篇一个 `.md`，文件名即 slug。
- `src/content/blog-zh/`：中文全文，slug 与英文一致。
- `src/components/`：可复用 UI；不要把页面逻辑塞进组件。
- `src/layouts/`：页面骨架。`BaseLayout` 负责 SEO/head，`ArticleLayout` 统一中英文技术文章版式，`ReadingLayout` 负责阅读室。
- `src/pages/`：主站路由，`src/pages/zh/` 为中文路由，`src/pages/play/` 生成游戏目录和独立游戏页。
- `src/community/` 与 `backend/community/` 实现账号、收藏、计时与发言。发言通过关键词检查后发布，作者和站长可改删。论坛本期讨论在 `src/community/discussions.ts` 中关联原文讨论串。
- `src/data/`：结构化数据（项目列表等）。
- `src/styles/global.css`：设计 token 和全局样式；新增样式优先用变量。
- `public/`：静态资源，包含工具箱、游戏脚本和样式。站点的 `ads.txt` 与 `robots.txt` 位于根路径。

## 内容规范

- 各栏目按当月可核实的资料、值得单独解答的问题和完整作品选题。Java、AI 教程、技术资讯、散文、短篇小说与寓言都适用。每月各栏的篇数和占比由选题决定，两个语言版本合计为一篇。资料丰富时可多写；同一选题只增量更新，篇数相同的月份也可如实保留。
- 2026 年的 Java 与 AI 补档合计沿用每月超过 100 篇的下限。归档日期以当时已公开的资料为依据，另记实际首次上线日期。阅读室保留作品的创作年代。
- AI 专栏复用博客正文和原有讨论串。中英文稿使用相同的 `ai` 元数据；资讯填写 `kind: news`、事件日期 `eventDate`、原始公告 `source` 和发布方 `publisher`。使用教程填写 `kind: guide` 及 `topic`（`prompts`、`work`、`connections`、`evaluation` 或 `history`）。AI 情报按事件日期归月，2026 年每月超过 50 篇，两个语言版本合计为一篇，实际数量随可核实资料而定。使用教程按主题编排。AI 术语学习、AI 粉皮书、AI 实训室、岗位能力对标分别使用 glossary、handbook、lab、roles，独立于情报计数。
- 文言作品的中文页依次刊载底本原文、白话译文与原有赏析。英文页按同一段落独立翻译，保留人物口吻、转折和篇末议论；参读链接写明是同篇译注、异文还是全书参考。两个语言版本都以读后有感和思考收尾。
- 语言：英文；代码、命令、变量名、文件名、Git commit 用英文。
- 第一人称、具体、有取舍；至少包含一个真实项目中的细节（bug、测量、成本、失败方案）。
- 不要写“AI 味”的泛泛介绍；不要批量生成后直接发布。
- 代码块必须带语言标签；关键 API 注明版本（如 Spring Boot 3.5 / Spring AI 1.0）。
- 英文正文 + 中文全文：英文在 `/blog/`，中文在 `/zh/blog/`，两篇互相链接。
- 英文文章带 `summaryZh`（≤300 字）中文摘要；中文全文不需要摘要。
- 代码块和注释用英文；中文正文用简洁、通俗的中文。
- Frontmatter 必填：

```yaml
---
title: "..."
description: "..."
pubDate: 2026-12-01
tags: ["Spring AI", "RAG"]
featured: false
draft: false
---
```

- 草稿用 `draft: true`，不会进入构建和 RSS。
- 修改文章时更新 `updatedDate`。
- 相关文章之间加内部链接。

## SEO 检查

- 标题具体，描述 150–300 字符，像搜索结果摘要。
- 每篇至少一个内部链接。
- 图片有 alt；代码有语言标签。
- 发布前跑 `npm run build`，检查英文/中文两套页面、canonical、sitemap、RSS。
- 语言切换由 `Header` 按路径自动处理：`/blog/x/` ↔ `/zh/blog/x/`。
- 通过 `PUBLIC_SITE_URL` 指定构建所用的标准地址，检查 Astro 页面和工具箱、游戏资源的 canonical 与站点地图。

## 审稿

项目 Skill 在 `.claude/skills/`：

- `technical-tutorial-review`：技术准确性、结构、中英一致性、发布门禁。
- `humanizer`：去 AI 味，保留事实。
- `content-seo`：搜索意图、关键词、E-E-A-T、内链。

顺序：**技术准确 → 结构 → 中英一致 → SEO → 文风**。
发布前跑 `python -I scripts/review_articles.py` 和 `npm run build`。

## 命令

```bash
npm install
npm run dev
npm run build
npm run preview
```

## 部署

- Worker `sakura-site` 提供正式站点 `objectnotfound.top`。
- 运行 `npm run deploy:workers` 发布。静态路由和私有后端绑定位于 `wrangler.workers.jsonc`。
- 不要把 `.env`、密钥、AdSense 私密配置提交到仓库。

## AdSense

- 广告投放已关闭。正式域名的公开发布商编号在 `src/data/publisher.mjs` 中，`PUBLIC_ADSENSE_CLIENT` 可覆盖该编号。仅生成验证标签与 `/ads.txt` 卖方记录。
- `npm run audit:content` 检查双语内容、相似正文和阅读室来源。新收录公版原文需核对版本和授权，再登记 `scripts/reading-sources.json`。
- 不要点击自己的广告；不要鼓励点击。
- 启用广告前核对 EEA、英国、瑞士等地区的适用要求并配置 Google 认证的 CMP。
- 广告只是覆盖成本，不能为了广告牺牲内容质量。

## GitHub 配套

- 每篇教程尽量对应一个可运行 repo 或一个明确的 demo 目录。
- repo README 要包含：一句话定位、快速开始、截图/GIF、对应文章链接、License。
- 不刷 star、不买粉；用内容和真实 issue/PR 增长。
- 站点 `src/data/projects.ts` 与 GitHub repo 保持同步。

## 禁止

- 不要引入数据库、登录、评论系统，除非有明确需求。
- 不要把 LLM API key 放在前端或仓库。
- 不要使用 Vercel Hobby 承载商业 AdSense 站。
- 不要为了“更新频率”发布低价值内容。
