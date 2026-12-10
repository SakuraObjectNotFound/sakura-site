# 文章审稿报告

日期：2026-12-10
范围：7 篇英文教程 + 7 篇中文全文；另有 16 篇阅读室选读，每篇提供独立的中英文页面
人工评分：下方评分表记录最初评审的 5 组文章；两篇新增教程完成结构检查，后续补充人工评分。

## 结论

7 组中英文章的可运行代码块一致，中英页面互链可用，每篇有 3 条站内相关阅读链接。两篇新增教程的代码片段和页面结构已列入审阅脚本结果。

- RAG 示例最近一次记录的 Maven 构建通过；Spring AI 1.0 的 `@Tool`、`@ToolParam`、`SearchRequest.Builder.filterExpression`、`ChatClient.StreamResponseSpec.content()` 已用 `javap` 核对。
- 英文文章都有 `summaryZh`；中文全文通过布局链接回英文版本。
- 现有评分表覆盖 5 组文章。RAG 评估与 pgvector HNSW 调优两组目前只有结构、代码块和互链检查结果。

## 评分

| 文章 | EN | ZH |
|---|---:|---:|
| RAG + pgvector | 90 | 88 |
| SSE streaming | 87 | 85 |
| Tool calling | 88 | 86 |
| Spring AI vs LangChain4j | 88 | 86 |
| WeChat mini program backend | 86 | 85 |

判定标准：≥85 为 PASS；70–84 为 CONDITIONAL；<70 或出现 P0 为 FAIL。

## 指标

| Lang | Slug | Title chars | Desc chars | Words/Chars | H2/H3 | Code | Links | summaryZh |
|---|---|---:|---:|---:|---:|---:|---:|---|
| EN | evaluate-rag-retrieval-and-answers | 57 | 139 | 803/4899 | 5 | 2 | 3 | yes |
| EN | spring-ai-rag-existing-spring-boot | 58 | 151 | 1610/10593 | 13 | 13 | 3 | yes |
| EN | spring-ai-tool-calling-java | 59 | 144 | 869/4749 | 13 | 5 | 3 | yes |
| EN | spring-ai-vs-langchain4j | 59 | 135 | 815/4334 | 8 | 0 | 3 | yes |
| EN | streaming-llm-responses-spring-boot-sse | 47 | 139 | 903/5244 | 14 | 9 | 3 | yes |
| EN | tuning-pgvector-hnsw-recall-latency-storage-cost | 55 | 136 | 822/4729 | 5 | 6 | 3 | yes |
| EN | wechat-miniprogram-ai-backend | 64 | 135 | 785/4069 | 9 | 3 | 3 | yes |
| ZH | evaluate-rag-retrieval-and-answers | 26 | 70 | 293/3086 | 5 | 2 | 3 | — |
| ZH | spring-ai-rag-existing-spring-boot | 43 | 71 | 756/7259 | 12 | 13 | 3 | — |
| ZH | spring-ai-tool-calling-java | 41 | 60 | 253/2753 | 13 | 5 | 3 | — |
| ZH | spring-ai-vs-langchain4j | 44 | 60 | 145/1881 | 8 | 0 | 3 | — |
| ZH | streaming-llm-responses-spring-boot-sse | 32 | 71 | 320/3219 | 13 | 9 | 3 | — |
| ZH | tuning-pgvector-hnsw-recall-latency-storage-cost | 28 | 51 | 291/2897 | 5 | 6 | 3 | — |
| ZH | wechat-miniprogram-ai-backend | 30 | 60 | 171/2021 | 9 | 3 | 3 | — |

可运行代码块对照排除按语言本地化的 `text` 示意图。7 组文章均为 `runnable_code_same=True`，英文与中文正文各有 3 条站内链接。英文页在 `PostLayout` 链接到中文页；中文页在 `PostLayoutZh` 链接到英文页。

## 已完成的审阅修订

1. 为每组文章建立 3 条相关站内相关阅读链接。
2. 对齐 RAG 示例的“不知道”提示语和工具调用示例中的工具描述。
3. 更新中文首页标题为 `Java 团队的 AI 集成笔记`。
4. 为英文与中文文章布局补充互链。
5. 为 RAG 评估和 HNSW 调优文章增加项目页入口，便于读者查看可运行示例。

## 后续改进项

1. 英文标题长度目前为 47–64 个字符，描述长度为 135–151 个字符；可依据搜索摘要显示情况调整。
2. Streaming 与 tool calling 教程的代码已经按 Spring AI 1.0 签名核对；增加最小演示项目可以让读者直接编译示例。
3. `BaseLayout` 已为中英技术文章输出 `hreflang` alternate；阅读室使用独立布局并为每篇中英页面设置互相 alternate。
4. `humanizer` 检查项已用于文章审阅；逐句润色可以继续改善语气一致性。

## 本轮检查记录

- 运行 `python -I scripts/review_articles.py`，输出 7 组文章的标题、描述、章节、代码块、内链和摘要指标。
- 当前路由清点为 59 个页面（英文 30 + 中文 29）；阅读室有 16 篇选读及两篇分类首页，每篇分别提供英文与中文页面；中英 RSS 与 sitemap 路由存在。
- `npm run build` 已生成 59 个静态页面；`python -I scripts/review_articles.py` 检查了 7 组技术教程的代码块和互链。

## 阅读室审阅

- 16 篇阅读室原创正文分为技术研究、散文、短篇小说和中国寓言，每类 4 篇；每篇分别提供英文和中文页面。
- 每篇标注来源和选材信号，正文之后依次呈现读后有感和思考；中英文页面各自只显示一种语言。
- 散文与小说导读标注公开材料范围，并链接到原刊、出版社或推荐页面；页面正文为阅读室原创导读。
- 三则公版古典寓言收录原文与英文新译；2026 年获奖寓言条目提供名单信息和阅读指南。
- 第七届谢璞儿童文学奖的 2026 年度寓言名单按 2026-12-08 公示结果描述。
- 页面在同域使用 Reading Room 独立品牌；语言选择保存在浏览器中；当前无评论写入，论坛后端列入 GCP 路线评估。

## 发布状态

- [x] 作者与站点域名已配置
- [x] 中英代码块一致（可运行部分）
- [x] 每组文章有 3 条站内链接
- [x] 内容已推送到 GitHub 的项目仓库
- [x] Cloudflare Pages Direct Upload 与自定义域已启用
- [ ] 自动构建与部署工作流
- [ ] AdSense 审核通过后启用广告
