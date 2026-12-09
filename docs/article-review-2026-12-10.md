# 文章审稿报告

日期：2026-12-10
范围：5 篇英文教程 + 5 篇中文全文
审稿 Skill：`technical-tutorial-review`（配合 `humanizer`、`content-seo`）

## 结论

**PASS（修复 P1 后）**。没有 P0；P1 已修；剩余 2 项 P2 可选。

- 所有文章都有 3 个相关内链（原来为 0）。
- 中英文章的**可运行代码块**已对齐（`text` 示意图按语言本地化，属有意差异）。
- RAG 示例 repo 的 Maven 构建通过；Spring AI 1.0 的 `@Tool`、`@ToolParam`、
  `SearchRequest.Builder.filterExpression`、`ChatClient.StreamResponseSpec.content()` 已用
  `javap` 核对。
- 英文文章都有 `summaryZh`；中英文章通过布局互相链接。

## 评分

| 文章 | EN | ZH |
|---|---:|---:|
| RAG + pgvector | 90 | 88 |
| SSE streaming | 87 | 85 |
| Tool calling | 88 | 86 |
| Spring AI vs LangChain4j | 88 | 86 |
| WeChat mini program backend | 86 | 85 |

判定：≥85 为 PASS；70–84 为 CONDITIONAL；<70 或 P0 为 FAIL。

## 指标

| Lang | Slug | Title chars | Desc chars | Words/Chars | H2/H3 | Code | Links | summaryZh |
|---|---|---:|---:|---:|---:|---:|---:|---|
| EN | spring-ai-rag-existing-spring-boot | 66 | 133 | 1187/7335 | 12 | 7 | 3 | yes |
| EN | spring-ai-tool-calling-java | 59 | 144 | 869/4749 | 13 | 5 | 3 | yes |
| EN | spring-ai-vs-langchain4j | 59 | 135 | 815/4334 | 8 | 0 | 3 | yes |
| EN | streaming-llm-responses-spring-boot-sse | 47 | 139 | 903/5244 | 14 | 9 | 3 | yes |
| EN | wechat-miniprogram-ai-backend | 64 | 135 | 785/4069 | 9 | 3 | 3 | yes |
| ZH | spring-ai-rag-existing-spring-boot | 45 | 46 | 466/4607 | 11 | 7 | 3 | — |
| ZH | spring-ai-tool-calling-java | 41 | 60 | 253/2753 | 13 | 5 | 3 | — |
| ZH | spring-ai-vs-langchain4j | 44 | 60 | 145/1881 | 8 | 0 | 3 | — |
| ZH | streaming-llm-responses-spring-boot-sse | 32 | 71 | 320/3219 | 13 | 9 | 3 | — |
| ZH | wechat-miniprogram-ai-backend | 30 | 60 | 171/2021 | 9 | 3 | 3 | — |

## P1：已修

1. **内链为 0** → 每篇文章新增 3 个相关阅读链接（中英各自指向对应语言）。
2. **RAG 代码里“不知道”提示语不一致** → 中文版对齐英文版。
3. **Tool calling 代码里的工具描述不一致** → 中文版对齐英文版。
4. **中文首页标题缺少中文关键词** → 改为 `Java 团队的 AI 集成笔记`。
5. **中英互链**：英文页通过 `PostLayout` 指向 `/zh/blog/<slug>/`，中文页通过
   `PostLayoutZh` 指回 `/blog/<slug>/`，已核对。

## P2：建议但未阻塞

1. **英文标题/描述长度**：RAG 标题 66 字符，描述 133–144；SEO 目标约 50–60 / 150–160。
   内容没问题，想更贴 Google 摘要可以再收一点。
2. **Streaming / tool calling 还没有独立 demo repo**：代码已对照 Spring AI 1.0 签名，但没有像
   RAG 那样完整编译。下一步各补一个最小 repo，或在文章顶部标注“片段需接入项目”。
3. **未加 `hreflang`**：中英页面已有互链和语言切换；如果要做更严格的国际 SEO，可在
   `BaseLayout` 加 `hreflang` alternate。
4. **文风**：已用 `humanizer` 的检查项扫过，未做逐句重写；正式发布前可再跑一遍纯风格润色。

## 已验证

```bash
# RAG 示例
cd repos/spring-boot-rag-pgvector
mvn -q -DskipTests package

# 站点
cd site/java-ai-notes
python -I scripts/review_articles.py
npm run build
```

构建结果：21 个页面（英文 11 + 中文 10），RSS 与 sitemap 正常。

## 发布前清单

- [x] 作者：`SakuraObjectNotFound`
- [x] 邮箱：`objectnotfound6@gmail.com`
- [x] 域名：`https://zhongjiarong.eu.cc`
- [x] 中英代码块一致（可运行部分）
- [x] 每篇 3 个内链
- [x] push 到 GitHub（三个 public repo）
- [ ] Cloudflare Pages 连接 + 自定义域
- [ ] AdSense 审核通过后再开广告
