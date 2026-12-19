# AI 选题库

站长登录[管理中心](https://objectnotfound.top/zh/admin/#staff-sakura)后，展开「AI 选题库」可按主题浏览原文。状态栏显示上次尝试时间和需要重试的订阅源。当前只有站长的会话可以从管理接口读取列表。访客访问网站不会触发采集。

## 采集范围

[Worker](../workers/index.js) 每小时第 45 分钟按 UTC 小时轮询一个[固定订阅源](../workers/news-inbox.js)，12 小时一轮。原有的每日免费模型价格检查保持独立。采集使用 RSS 和 Atom，仅读取每个订阅最近的前 50 项。不会抓取链接指向的正文，不运行订阅里的代码或指令。

订阅包含 OpenAI、Google AI、Gemini、Google DeepMind、Hugging Face、Inside Java，以及 GitHub 上的 Spring AI、LangChain4j、MCP、Codex、Claude Code 和 Gemini CLI 发行记录。忽略 nightly、alpha、canary 和 snapshot 等频繁构建。只有更新时间的条目会显示「更新」，写稿时需要单独核对发布日期。

Worker 在本地用少量人工标注短语训练的朴素贝叶斯分类器初分标题，项目发行记录按项目归类。分类供选题时参考。没有接入按量付费的推理服务。每轮正常只读取和写入一次 KV。存储在独立的 NEWS_INBOX 命名空间内，键为 `inbox:v1`。订阅失败时保留已有的有效记录，下轮再试。每个来源最多 30 条，全库最多 240 条，滚动保留最近 60 天。脚本去掉网址查询串，按网址或相同标题去重，项目版本号按仓库区分。不同标题报道同一事件的情形需要编辑复核。

## 编辑流程

只有站长明确要求开始时才写稿。先查看选题库，按事件合并同一消息，查找站内已有文章，再回到原始发布页核对时间、版本、开放地区、费用和适用条件。区分已发布、预告和试验。引用公开原始资料并独立撰写中英文稿件。正文、提交和发布均不由采集任务执行。已经报道的来源链接可加入 `covered` 列表，下次轮询会清除对应条目。

维护者可在项目根目录使用已登录的 Wrangler 读取列表。不要把导出文件、账号凭证或完整原文提交到仓库或静态目录。

```sh
npx --yes wrangler@4.172.1 kv key get inbox:v1 --binding NEWS_INBOX --config wrangler.workers.jsonc --remote --text
```

可在 [Cloudflare 计划任务](https://developers.cloudflare.com/workers/configuration/cron-triggers/)检查触发记录，在 [KV 用量说明](https://developers.cloudflare.com/kv/platform/limits/)核对账户限制。停用采集只需从 Worker 配置移除每小时任务并部署，保留每日任务。停止写入后缓存将在最后一次写入的 61 天后失效。
