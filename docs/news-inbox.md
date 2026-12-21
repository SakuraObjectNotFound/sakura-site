# AI 选题库

站长登录[管理中心](https://objectnotfound.top/zh/admin/#staff-sakura)后，展开「AI 选题库」可按主题浏览原文。状态栏显示上次尝试时间和需要重试的订阅源。当前只有站长的会话可以从管理接口读取列表。访客访问网站不会触发采集。

## 采集范围

[Worker](../workers/index.js) 在每小时第 5、20、35、50 分钟各检查一个[固定订阅源](../workers/news-inbox.js)，每 3 小时遍历全部 12 个源。每日价格检查单独运行。采集器读取 RSS 或 Atom 的前 100 项，保存标题、链接、来源、时间、主题等元数据。遇到新的 DeepMind 博客链接时，每轮最多向该域的博客路径发送 4 个 HEAD 请求，只核对指向 Google 官方博客的首跳，按 7 天间隔复查。采集器只保留重定向关系和订阅元数据。

订阅包含 OpenAI、Google AI、Gemini、Google DeepMind、Hugging Face、Inside Java，以及 GitHub 上的 Spring AI、LangChain4j、MCP、Codex、Claude Code 和 Gemini CLI 发行记录。忽略 nightly、alpha、canary 和 snapshot 等频繁构建。只有更新时间的条目会显示「更新」，写稿时需要单独核对发布日期。

## 去重与归档

Worker 用本地朴素贝叶斯分类器初分主题，发行记录按项目分类。采集只使用已有的 NEWS_INBOX 命名空间。任务按地址去掉参数和末尾斜线，应用核实过的跳转映射，再检查规范化标题。GitHub 版本号按项目区分。不同来源报道同一事件时，还需编辑判断是否合并。

- 待选列表存于 `inbox:v1`，每个来源最多 60 条，共 720 条，按条目时间滚动保留 60 天。
- 从待选列表移出的资料按北京时间写入 `archive:v1:YYYY-MM`，保留原始地址、移出时间和原因。每月的归档在最后一次写入后保留 366 天。站长可以在「AI 选题库」选择月份、按主题筛选并打开原文。
- 常规轮询读写各一次。当待选资料移出时，额外读写当月归档各一次。先写归档再更新待选列表。归档写入失败时保留原列表。订阅获取失败时记录状态和上次成功时间。
- 新文章采用的地址进入 `covered` 后，下一轮归档会将其标为「已采用」。历史记录从启用时可用的快照开始。首次从快照恢复的资料按恢复月份入档。

## 编辑流程

只有站长明确要求开始时才写稿。先查看选题库，按事件合并同一消息，查找站内已有文章，再回到原始发布页核对时间、版本、开放地区、费用和适用条件。区分已发布、预告和试验。引用公开原始资料并独立撰写中英文稿件。正文、提交和发布均不由采集任务执行。已经报道的来源链接可加入 `covered` 列表，下次轮询会清除对应条目。

维护者可在项目根目录使用已登录的 Wrangler 读取列表。不要把导出文件、账号凭证或完整原文提交到仓库或静态目录。

```sh
npx --yes wrangler@4.172.1 kv key get inbox:v1 --binding NEWS_INBOX --config wrangler.workers.jsonc --remote --text
```

可在 [Cloudflare 计划任务](https://developers.cloudflare.com/workers/configuration/cron-triggers/)检查触发记录，在 [KV 用量说明](https://developers.cloudflare.com/kv/platform/limits/)核对账户限制。停用采集时从 Worker 配置移除每 15 分钟的任务并部署，保留每日任务。待选列表在停止写入 61 天后失效，历史归档按独立期限保留。
