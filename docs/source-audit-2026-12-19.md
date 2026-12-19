# 外部资料与双语编辑复核 · 2026 年 12 月 19 日

[405 个地址及处置依据](source-audit-2026-12-19.csv) · [478 组文章及中英文对照结果](article-audit-2026-12-19.csv) · [前一批 65 项](source-recheck-2026-12-18.md)

从 `ae09ebe5` 的公开正文、阅读室主出处、AI 来源字段重新提取链接。去除锚点后共有 470 个地址，减去[前次未直接取回的 65 个地址](content-sources-2026-12-18.csv)，得到本表 405 项。它们与 478 个选题有 665 组引用关系。两个语言版本合计 956 页。编辑基线为 `5a567a23`。

## 编辑结果

- 这次复访有 376 个地址返回 200，29 个返回 403。后者包含 17 个古文参读页与 12 个旧版 Java 汇总页。请求结果受时间和网络影响。部分返回 200 的页面只有验证提示、脚本入口或重定向提示。
- 在这 405 个旧地址中，16 个上轮已经替换，37 个本轮撤下或替换，352 个继续作为资料。继续引用的地址本轮均取回正文。清单中的“沿用”只描述 URL，文章仍可能有编辑。论文、项目、发布记录和协议按题名、版本、文件、摘要或章节核对，古文按底本、篇名和情节对照。辅助资料移除时，清单可列出原先已存在的主出处。
- 同步修改 182 组，其中 111 组技术与 AI 专栏、60 组中文作品、11 组阅读室技术选读。另 296 组未改动。未合并或改变文章路径。另行新增的两篇 Google 消息未计入这 478 组。
- [《龙》](https://objectnotfound.top/zh/reading/186-liaozhai-the-child-from-mount-hua/)原来的辅助译文未包含王茂才养子的故事，现据[《聊斋志异》卷十二](https://zh.wikisource.org/zh-hans/聊齋志異/第12卷#龍)重译。另重译《戏书颜回事》《记梦参寥茶诗》《狮子》《杨疤眼》、《安期生》《治圃》《致人之道》《知止》《麋虎》。文言原文未改。《鞠乐如》另注姓名异文。
- Java 练习去掉了 46 处过宽的模块目录引用，按需改为语言规范或具体方法。另有 62 篇将 Spring AI 发布信息明确标为版本背景。检索排名计分示例现在直接指向 [NIST 的第 9 页评分方法](https://trec.nist.gov/pubs/trec8/papers/qa8.pdf#page=9)，损失掩码示例改用 [PyTorch 2.10 文档](https://docs.pytorch.org/docs/2.10/generated/torch.nn.CrossEntropyLoss.html)。
- [Freehand](https://objectnotfound.top/zh/reading/01-freehand/)现在从修复样例缺失的测试考察记忆整理，[HarnessTax](https://objectnotfound.top/zh/reading/02-harnesstax/)另设 20 张工单计算每次尝试和每次验收通过的成本。协议选读区分 HTTP/2 流与 HTTP/3 协商、DNS 否定缓存与委派等主题。相近主题依据实验目标、输入和读者能验证的结果决定是否保留。

## 对照边界

站内比对覆盖原有的 500 个公开选题，按语言对编辑正文取字符四元组，计算 TF-IDF 余弦相似度。逐篇表中“最近篇”指词面上最接近的另一篇，分数用于定位相似段落。代码、表格、标题、引文标记行和公版中文原文等不参与该项评分。例子中的相同工具名称、类名和术语也会影响结果。

外部比对将代码、链接和中文原作与本站写作分开。以连续 12 个汉字或 8 个英文单词为复读提示，忽略标点和大小写，汉字统一简繁。用同一批旧资料复比，达到提示条件的记录由 10 条降至 1 条，保留项是《再生》获奖报道中的奖项全称。没有将取不到的文本计作查重成功。对部分访问受限的资料使用上轮留存的公开内容，图片型 PDF、页面脚本及未公开正文无法完整参加文本对照。没有把来源全文加入仓库。

120 篇中文作品按底本抽离正文核对，含上轮更换的两处主出处。统一简繁、忽略标点后，另核对了《记承天寺夜游》的夹注及《种梨》的“啖／啗”字形。现代出版物导读按公开书介、报道或公示审阅，不对未公开作品全文作判断。文本匹配结果无法证明独立创作或替代许可审查。

## 上线内容

- [Codex 重置追踪](https://objectnotfound.top/zh/ai/codex-reset/)位于 AI 专栏。公开时间线和预测来自 [codex-reset.com](https://codex-reset.com/) 的[开发者接口](https://codex-reset.com/developers/)，由第三方整理。本站 <code>GET /api/codex-reset</code> 在返回值中保留 <code>source</code>。Worker 按需读取 <code>/api/timeline</code> 和 <code>/api/forecast</code>，全站共用五分钟缓存。只统计已确认的常规重置，储备额度与预告单列。页面只在可见时定期刷新，离线可读最近缓存或带日期的内置快照。手填用量只留在浏览器，日历文件在本地生成。
- [Gemini Helium](https://objectnotfound.top/zh/blog/gemini-helium-free-tier/)分别引用[英文公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)、[中文公告](https://china.googleblog.com/2026/12/gemini-helium.html)和[开发者价目表](https://ai.google.dev/gemini-api/docs/pricing#gemini-helium)。[Gemini Decision 2](https://objectnotfound.top/zh/blog/gemini-decision-2-document-checks/)依据[项目公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)和[接口说明](https://ai.google.dev/gemini-api/docs/decisions-api)，使用虚构单据。发布日期为本站撰写日，情报时间线使用官方事件日期。
- 本地构建生成 1,191 页，站点地图收录 1,174 个地址。78 项 Node 测试、30 项浏览器测试通过。逐页检查 956 个页面，主出处、外部链接与内容文件一致。
