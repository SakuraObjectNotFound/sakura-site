# objectnotfound（中文说明）

本来只想查一个 Java 报错。多开三个标签页，模型在翻资料，苏轼正出门赏月，你还差一步就能拼出 2048。欢迎来到 **objectnotfound**。这里有 Java 教程、AI 专栏和双语阅读室，能在论坛发帖、收藏文章、关注主题，工具箱和游戏厅都在浏览器里运行。

[AI 专栏](https://objectnotfound.top/zh/ai/)包含 AI 情报、AI 术语学习、AI 粉皮书、AI 实训室、岗位能力对标和使用教程。情报按事件月份归档，可筛选研究与公告、模型目录变动和工具发行记录。[代码实训](https://objectnotfound.top/zh/ai/lab/code/)支持 Python、Java、JavaScript 和 TypeScript，代码在浏览器本机运行。可以直接写 [Python](https://objectnotfound.top/zh/ai/lab/code/#scratch/py) 或 [Java](https://objectnotfound.top/zh/ai/lab/code/#scratch/java)，也可以做 9 道 AI 练习。[算法题库](https://objectnotfound.top/zh/ai/lab/algorithms/)收录 316 道题，按 17 个题型、3 档难度筛选。76 道单项题和 240 道综合题共有 3,102 组公开用例，每题都配有样例推演、四种语言的参考代码和时间、空间复杂度分析。编辑器支持本地补全和草稿保存。岗位自评保存在读者自己的设备上。

站点地址：**https://objectnotfound.top** · English: [README.md](README.md)

[联系站长](https://objectnotfound.top/zh/contact/) · [2026 年 12 月 17 日全站审核](docs/site-audit-2026-12-17.md) · [2026 年 12 月 18 日双语逐篇审核](docs/content-review-2026-12-18.md) · [30 天推广计划](docs/promotion-plan-2026-12-13.md)

[Codex 重置追踪](https://objectnotfound.top/zh/ai/codex-reset/) 使用 [codex-reset.com](https://codex-reset.com/) 公开数据。[站长选题库](docs/news-inbox.md)只收集订阅线索，写稿须等站长明确提出。

## 技术栈

- Astro 7 + Node.js 24 + Markdown content collections
- 纯 CSS，无客户端框架
- Cloudflare Workers Static Assets
- 可选 Google AdSense

## 构建和检索检查

Node 版本见 `.node-version`。CI 检查双语内容、生成页面和 Worker。在 Python 3.13 环境执行 `npm run test:backend`，可运行社区与检索两套测试。文章内链需要直接指向公开页面，章节标识必须存在。旧书签继续使用跳转映射。

`svgo@4.1.0` 的依赖版本在 `package.json` 里单独指定。升级时运行 `node --test tests/svg-pipeline.test.mjs`，再从干净目录构建。上游项目更新选择器依赖后，复查这些版本约束。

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
src/components/      Header、Footer、卡片、TOC、交互练习
src/layouts/         基础布局、中英文共用的文章布局、阅读室布局
src/pages/           主站、工具箱与游戏厅页面
src/pages/zh/        中文路由：/zh/、/zh/blog/、/zh/reading/、/zh/projects/、/zh/about/
src/community/       账号、阅读偏好、讨论与发言管理界面
workers/             Cloudflare Worker 和社区 API 网关
backend/community/   GCP 上的 Python 服务、SQLite 数据模型与测试
src/data/arcade.mjs  游戏目录、分类与玩法说明
public/tool/         工具脚本、样式和静态资源
public/play/         游戏脚本、样式和静态资源
public/              favicon、OG 图、robots.txt、实验脚本
docs/                站点审核报告与推广计划
```

## 内容规范

- 英文教程在 `/blog/`，中文全文在 `/zh/blog/`。
- 英文文章带中文摘要（`summaryZh`），并链接到中文全文。
- 代码块标语言；注明 Spring AI 版本。
- 草稿用 `draft: true`，不会进入构建和 RSS。
- 阅读室按四类整理选读，中英文页面独立。正文末尾依次是读后有感和思考。
- 现代文学条目提供原创导读、作品出处和出版信息。公版文学附中文底本和英文新译，选段单独标识。阅读室支持四档字号、三档行距、正文进度和来源定位，设置保存在当前浏览器。

首页按 `/` 可搜索技术文章、AI 专栏和阅读室的标题、作者及主题。第一次搜索或生成推荐时，浏览器载入当前语言的索引，两处共用同一份数据。首页选读在 `src/components/HomePage.astro` 维护。

技术文章与 AI 专栏的中英文版共用 `ArticleLayout.astro`。`ReadingTools.astro` 为文章和阅读室提供字号、阅读进度、代码复制和章节定位。中英文章节数一致时，切换语言会定位到对应序号的小节。

访客的关注、收藏和有效阅读时长保存在当前域名的 IndexedDB。首页在本机根据这些记录推荐文章。公开发言按需从社区服务读取，登录后使用独立的账号阅读档案。

## 浏览器回归测试

安装 Python Playwright 和 Chromium 后运行以下命令。测试启动本地静态服务器，模拟社区离线和目录请求失败，检查导航、搜索重试、中英文切换、字号、收藏和阅读计时。使用本机 Chrome 或 Edge 时，可将环境变量 `CHROMIUM_PATH` 指向浏览器可执行文件。

```bash
npm run build
node --test tests/publisher.test.mjs
python -m unittest discover -s backend/community
python tests/site_navigation.py
python tests/guest_reading.py
python tests/reading_interface.py
```

## 部署

Cloudflare Workers 提供站点 `objectnotfound.top`，并通过私有 VPC Service 将社区请求转发至 GCP。

运行 `npm run deploy:workers` 构建和发布。GitHub Actions 验证构建。Workers Builds 可使用 `npm run build` 构建，并用 `npx --yes wrangler@4.172.1 deploy --config wrangler.workers.jsonc` 发布。

部署到其他域名时，在构建前把 `PUBLIC_SITE_URL` 设为对应的 HTTPS 站点地址。

论坛、文章评论和阅读档案共用账号与社区 API。发言经过文字检查即时公开，作者和站长可以编辑或删除。[站务管理](https://objectnotfound.top/zh/admin/)提供用户管理、邀请码和举报入口。只有站长可以任免管理员和查看操作记录。部署与权限见 [GCP 社区服务说明](backend/community/README.md)。

Worker 在边缘节点为游客缓存公开话题和评论的第一页，最长 10 秒。公开配置缓存 60 秒。登录用户、写入请求和私有接口都跳过缓存。构建末尾由 `scripts/check-rendered.mjs` 检查网页元数据、语言链接、声明的站点地图、联系入口和广告验证标记。

## AdSense

广告投放保持关闭。正式域名使用 `src/data/publisher.mjs` 里的公开发布商编号，在各页面生成验证标签，并在 `/ads.txt` 发布对应记录。其他域名默认不声明卖方。构建时可用 `PUBLIC_ADSENSE_CLIENT` 覆盖编号，显式设置为空字符串可关闭验证标记和卖方记录。开启投放前先复核 [Google 发布商政策](https://support.google.com/publisherpolicies/answer/10502938?hl=zh-Hans)、更新隐私说明，并对适用流量配置 [Google 认证的 CMP](https://support.google.com/adsense/answer/13554116?hl=zh-Hans)。未经核对的用户发言、参考记录页不安排广告。

## 内容与社区管理

每次构建先跑 `npm run audit:content`，检查中英文配对、阅读室来源与独立文章正文相似度。增加公版作品前要核对原作与所用版本的权利，再登记到 `scripts/reading-sources.json`。实验记录保留在站内检索与归档中，使用 `noindex, follow`，不进入站点地图和 RSS。会员可举报发言，站长在论坛管理区处理。访客可在隐私页管理本机阅读时长与草稿。

## 实验专题

[Java 边界测试](https://objectnotfound.top/zh/labs/java-api/) · [XQuery](https://objectnotfound.top/zh/labs/java-xquery/) · [概率计算](https://objectnotfound.top/zh/labs/java-prob/) · [ONNX](https://objectnotfound.top/zh/labs/ai-onnx/) · [Python 包升级](https://objectnotfound.top/zh/labs/ai-wheel/) · [历史费率](https://objectnotfound.top/zh/labs/ai-catalog/)

[本次整理与性能复测](docs/lab-consolidation-2026-12-17.md)区分文章、阅读室选篇和可对比的样本。原始 Markdown 保留在仓库。`isRecord` 标记的样本只发布结构化数据，不生成单篇文章。新增实验时，先看能否给现有主题补一个边界条件。每次构建都会核对成对样本、原始链接和旧地址跳转。验证旧网址请使用 Workers 环境，静态文件预览只提供新网址。

## 相关

- [GitHub 个人主页](https://github.com/SakuraObjectNotFound/SakuraObjectNotFound) — 作者介绍与项目入口。

- [spring-boot-rag-pgvector](https://github.com/SakuraObjectNotFound/spring-boot-rag-pgvector) — 配套 RAG demo。
- [objectnotfound](https://objectnotfound.top) — 线上站点。
- [浏览器工具箱](https://objectnotfound.top/zh/tool/) — JSON、Cron、JWT、编码与 SHA-256、时间戳、文本、UUID/密码、正则和图片工具。
- [objectnotfound 游戏厅](https://objectnotfound.top/zh/play/) — 五类共 32 款游戏。收藏、最近玩过和部分游戏的最高分保存在当前浏览器。

英文入口为 `/tool/` 和 `/play/`，中文入口为 `/zh/tool/` 和 `/zh/play/`。两种语言共用脚本和本地记录。新增游戏时，在 `src/data/arcade.mjs` 登记游戏、分类和玩法，再在 `public/play/assets/arcade/` 对应分类中实现并注册它的开局函数。点击重新开始时，游戏页会结束上一局计时并重置画面。

### 实训室运行与维护

首次运行对应语言时，浏览器从本站下载 [CPython 的 WASI 版本](https://github.com/brettcannon/cpython-wasi-build/releases/tag/v3.15.3)或 [TeaVM 与 javac](https://github.com/konsoletyper/teavm-javac)。Java 需要浏览器支持 WebAssembly GC，类库覆盖部分 JDK 功能。自由编程时，Java 的 main 用空白字符分隔的参数，Python 的 input() 每次读取一行。JavaScript 使用 QuickJS，TypeScript 先由 Sucrase 转译。每次执行限时 2 秒，加载和编译单独计时。

Python 和 Java 的固定版本文件放在 `public/lab-assets/20261226/`。页面将代码和输入传给隔离框架里的独立线程，浏览器核对公开用例。题库会记住通过的题号，代码草稿由读者主动保存。详见[组件许可](public/lab-assets/20261226/NOTICE.txt)。

构建后，用 Playwright 和 Chromium 运行 `python -m unittest discover -s tests -p lab_runtimes.py` 验证四种语言。需要复查运行文件时，用 Python 3.13 执行 `python scripts/prepare-lab.py staging-lab`，对照 `src/lab/assets.mjs` 和 `src/lab/vendor/` 的加载器。更新文件时创建新版本目录，同步修改缓存规则、校验值和许可说明。
