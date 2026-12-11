---
category: "technology"
weight: 17
title: "DeepInfer 昇腾推理开源：如何读懂生产推理基准"
description: "从 DeepSeek 的推理开源说明出发，拆解预填充、解码与端到端延迟，并给出适合业务评测的指标。"
byline: "深度求索 · 官方项目与更新说明"
signal: "截至 2026-12-11，GitHub 约 2.8 万星"
sourceLabel: "阅读 DeepInfer 官方仓库"
sourceUrl: "https://github.com/deepseek-ai/DeepInfer"
sourceDate: "2026-12-02"
readBasis: "依据官方仓库的基准说明与 12 月 2 日国内发布报道。"
authorNote: "我会先要按业务负载拆开的延迟数据，再看整体吞吐。一个带长检索上下文的客服机器人，和一个只返回简短标签的分类接口，对同一台服务器的要求不同。"
question: "用哪类请求做测试，最容易看出公开基准和你业务高峰之间的差距？"
publicDomain: false
---

## DeepSeek 开放了什么

[DeepInfer 官方仓库](https://github.com/deepseek-ai/DeepInfer)将这个项目定位为支撑其大规模服务的推理框架。[动点科技](https://cn.technode.com/post/2026-12-02/deepseek-deepinfer-ascend-production-code/)报道了 12 月 2 日面向华为昇腾平台开放的生产级推理代码。有了公开的代码和说明，开发者可以顺着基准条件核对性能数字。

## 把预填充与解码分开读

预填充处理输入上下文，解码逐步生成后续内容。带长文档的请求先考验预填充能力，回复很长的请求则会持续占用解码资源。两步可以交给不同的设备组。

仓库列出了两个阶段各自使用的设备。在所列配置中，预填充用 4 张 SM100 GPU 或 8 张昇腾 950 NPU，解码分别使用 64 张同类设备。比较结果时要连同设备配置、批大小、输入长度和输出长度一起看。省略这些条件后算出的硬件性能比例，回答的是另一个问题。

## 用业务里的请求做一次复测

取一组经过脱敏的代表性请求，分成短问题、带长检索上下文的问题和需要长答案的问题。在固定并发下，记录首 token 延迟、生成 token 之间的间隔、端到端延迟，以及在目标延迟内完成的请求数。再用一次高峰负载重测，把排队和超时也观察进去。

如果 Spring Boot 服务通过 SSE 输出，还要在 HTTP 客户端测量何时能看到第一段回复。检索时间、代理缓冲和模型首 token 延迟都会影响这个数字。站内的 [SSE 流式响应文章](/zh/blog/streaming-llm-responses-spring-boot-sse/)讲的是这条链路的应用侧。
