---
category: "technology"
weight: 17
titleEn: "DeepInfer on Ascend: What an Inference Benchmark Actually Measures"
titleZh: "DeepInfer 昇腾推理开源：如何读懂生产推理基准"
descriptionEn: "A fast benchmark and a user still waiting for word one. Time prefill, decoding and the full DeepInfer request separately."
descriptionZh: "榜单跑得飞快，用户还在等第一个字。把 DeepInfer 的预填充、解码和整段等待分开计时。"
bylineEn: "DeepSeek · official project and release notes"
bylineZh: "深度求索 · 官方项目与更新说明"
signalEn: "DeepInfer · benchmark conditions"
signalZh: "DeepInfer · 推理基准与运行条件"
sourceLabelEn: "Read the official DeepInfer repository"
sourceLabelZh: "阅读 DeepInfer 官方仓库"
sourceUrl: "https://github.com/deepseek-ai/DeepInfer"
sourceDate: "2026-12-02"
readBasisEn: "Based on the official repository benchmark notes and the 2 December mainland release coverage."
readBasisZh: "依据官方仓库的基准说明与 12 月 2 日国内发布报道。"
authorNoteEn: "I would ask for latency by workload before asking for a single throughput number. A support bot with long retrieved context and a request that returns a short label make different demands on the same server."
authorNoteZh: "我会先要按业务负载拆开的延迟数据，再看整体吞吐。一个带长检索上下文的客服机器人，和一个只返回简短标签的分类接口，对同一台服务器的要求不同。"
questionEn: "Two batches have the same token count. One has long prompts and short answers, the other the reverse. Which timing do you expect to diverge most?"
questionZh: "两批请求的总词元数相同，一批长输入短回答，另一批恰好相反。你预计哪项耗时差得最多？"
publicDomain: false
---

## What DeepSeek published

DeepSeek's [official repository](https://github.com/deepseek-ai/DeepInfer) describes DeepInfer as the inference framework behind its large-scale services. [TechNode's Chinese coverage](https://cn.technode.com/post/2026-12-02/deepseek-deepinfer-ascend-production-code/) reports the 2 December release of production inference code for Huawei Ascend. The release gives engineers code and documentation they can inspect alongside the performance claims.

## Read prefill and decode separately

Prefill processes the input context before the first generated token. Decode generates the continuation. A request with a long document puts pressure on prefill, while a long generated reply consumes decode capacity over many steps. The two phases can use different device groups.

The project's benchmark notes name the allocation for each phase. For the configurations reported there, prefill uses four SM100 GPUs or eight Ascend 950 NPUs, and decode uses 64 devices of the respective type. A comparison needs to retain that configuration, as well as batch size and prompt and output length. A hardware ratio computed after dropping those details answers a different question.

## Replay the calls your application makes

Take a small set of representative, anonymized requests. Separate short questions, long-context retrieval queries and requests that produce long answers. At a fixed concurrency, record time to first token, elapsed time between generated tokens, end-to-end latency and the number of requests completed within your latency target. Repeat at a peak-hour load so queueing and timeouts are visible.

For a Spring Boot service streaming its answers, also measure time to first result at the HTTP client. Retrieval, proxy buffering and the model's own first-token delay all affect when the user sees output. The companion [SSE article](/blog/streaming-llm-responses-spring-boot-sse/) covers the application side of that path.
