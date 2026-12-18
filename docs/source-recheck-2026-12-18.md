# 资料复核 · 2026 年 12 月 18 日

[逐条查看 65 项复核结果](source-recheck-2026-12-18.csv) · [初查快照](content-sources-2026-12-18.csv) · [双语内容审核](content-review-2026-12-18.md)

基线为 `ae09ebe5`。逐一复访上轮未能直接取回的 65 个地址，结合站点检索、版本库、标准文件与古籍转录核对。共涉及 69 个选题，中文和英文各 69 页。清单按旧地址排列，保留关联文章和两个语言的页面路径。多条来源可以指向同一篇文章。

| 旧资料 | 地址数 | 处理 |
| --- | ---: | --- |
| OpenJDK 提案 | 44 | 41 条改引 Oracle 的 API、工具、语言或迁移文档。另 3 条定位到 OpenJDK 发布版本的实现文件。 |
| 古文译文参读页 | 14 | 回到中文底本，重译白话和英文。8 篇另列《刘基集》卷二或卷三供对读。 |
| 技术报道 | 2 | 重写虚拟线程与 DeepInfer 两篇，用官方文档核对技术背景，另设可复算的情境。 |
| MCP 和 Agent Skills | 3 | 改引项目维护者的规范文件。MCP 使用 `2025-11-25` 标签，Agent Skills 引用主分支。 |
| 智能体评测 | 1 | 跟随跳转，核对文章及日期，正文和 AI 资讯卡统一指向 Anthropic 的研究页面。 |
| 网络连接 | 1 | 讨论通用的路径检查和中继机制，引用 IETF 的 RFC 8445 与 RFC 8656。 |

## 如何读清单

- 按本次最后一次请求结果统计，45 条返回 403，1 条返回 405，1 条返回 504，17 条遇到 TLS 错误或超时，另 1 条跟随重定向成功。初查结果单独保留。检索时仍可找到 [InfoQ 的报道](https://www.infoq.com/articles/virtual-threads-after-jdk24/)和 [Tailscale 介绍](https://tailscale.com/docs/reference/connection-types)。这些访问结果不足以判定原文已下线。
- 清单把链接和依据分列。JEP 编号及原有创建日期用于查找原提案，文档上的 JDK 版本说明读者实际打开的手册版本。例如 [JEP 315 选读](https://objectnotfound.top/zh/reading/033-jep-315/)直接对应 [OpenJDK 11 的 AArch64 三角函数实现](https://github.com/openjdk/jdk/blob/jdk-11%2B28/src/hotspot/cpu/aarch64/macroAssembler_aarch64_trig.cpp)。剔除了只回到文档首页的候选链接。
- [虚拟线程案例](https://objectnotfound.top/zh/reading/23-virtual-threads-and-model-queues/)以 [JDK 24 变更说明](https://docs.oracle.com/en/java/javase/24/migrate/significant-changes-jdk-24.html)为依据，按许可实际占用时长计算吞吐。[DeepInfer 案例](https://objectnotfound.top/zh/reading/17-deepinfer-production-inference/)依据[项目说明](https://github.com/deepseek-ai/DeepInfer)与[部署问答](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md)，区分离线推理与首段文字上屏。两篇均说明数据为假设。
- 古籍采用维基文库的公开转录，保留作者、版本、贡献者及许可入口。逐段核对时统一简繁、去掉标点，并区分《记承天寺夜游》的正文和行间异文。《塞翁失马》和《刻舟求剑》原来的底本入口只显示连接检查，已分别换为[《淮南子·人间训》](https://zh.wikisource.org/zh-hans/淮南子/人間訓)和[《吕氏春秋》卷十五](https://zh.wikisource.org/zh-hans/呂氏春秋/卷十五)。[《云梦田》](https://objectnotfound.top/zh/reading/206-yulizi-fields-at-yunmeng/)保留“人”，译文依[《刘基集》卷二](https://zh.wikisource.org/zh-hant/劉基集/02卷)的“入”处理，译注交代两种读法。

## 核验范围

1. 复访的 67 个引用落点对应 66 份去锚点后的文档。均取回 HTTP 200 并核对内容，有片段标识的链接另查页面锚点。检查范围包括本次采用和保留的主资料与对读资料。
2. 比对 138 页构建结果中的实际链接、两种语言的主来源、资讯元数据和阅读室来源按钮。全站发布文件未再检出清单中的旧地址。14 篇文言原文与修改前相同。
3. 对 55 篇技术类英文稿与本次采用的对应资料，去掉代码块、内联代码和链接后，按英文单词和数字做连续 10 词匹配，未发现命中。此项只覆盖能取回的相关资料，无法判断其他作品的改写关系或权属。古文、现代译文及转录贡献分开处理，未引入第三方现代译文。可参阅[著作权法第十三条](https://ipc.court.gov.cn/zh-cn/news/view-6244.html)和[维基文库版权信息](https://zh.wikisource.org/zh-hans/Wikisource:版权信息/全文)。本记录用于编辑复核，未做全网版权鉴定。
4. 本地构建生成 1,185 页，站点地图含 1,168 个可索引地址。75 项 Node 测试、29 项浏览器测试通过。
