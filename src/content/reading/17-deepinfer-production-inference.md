---
category: "technology"
weight: 17
titleEn: "Reading a DeepInfer Benchmark While the User Waits for the First Word"
titleZh: "读 DeepInfer 基准，为什么用户还要等第一个字？"
descriptionEn: "Four timestamps explain where 1.8 seconds went before the first words appeared on screen."
descriptionZh: "给一条流式回复记四个时间点，算清第一段文字出现前的 1.8 秒花在哪儿。"
bylineEn: "objectnotfound · Inference notes"
bylineZh: "objectnotfound · 推理性能笔记"
signalEn: "DeepInfer · Offline benchmarks and live latency"
signalZh: "DeepInfer · 离线基准与在线延迟"
sourceLabelEn: "Read the DeepInfer project notes"
sourceLabelZh: "查阅 DeepInfer 项目说明"
sourceUrl: "https://github.com/deepseek-ai/DeepInfer"
sourceDate: "2026-11-28"
readBasisEn: "The date is that of the performance update in the DeepInfer repository. The project describes its scope there. The timing exercise is ours."
readBasisZh: "日期取自 DeepInfer 仓库的性能更新。项目范围依据官方说明，文中时间线为本站设计的练习。"
authorNoteEn: "A single tokens-per-second figure leaves out the second someone spent staring at an empty chat bubble. I would record the first visible text in the browser and count the requests that never got that far separately."
authorNoteZh: "如果只保留每秒生成多少个词元，我会错过用户盯着空白气泡的那一秒。现在我会在页面上记下第一段文字真正画出来的时刻，也把一直没显示出文字的请求单列出来。"
questionEn: "If halving the output brings the last word forward but leaves the first word just as late, which measurements would help you explain the difference?"
questionZh: "如果把输出长度减半，最后一个字提前出现，第一个字却没变快，你会保留哪些数据来解释这次变化？"
publicDomain: false
---

## The question a throughput table leaves open

Imagine a team adding a throughput chart to the acceptance report for a customer support chatbot. The person signing off has one question. How long after pressing Send will a customer see the first words of the reply?

The [DeepInfer project notes](https://github.com/deepseek-ai/DeepInfer) describe what the offline release supports and what a complete service still needs, including a KV cache system for reusing context. When reading a comparison in the [deployment Q&A](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md), jot down the input length, concurrent request count and hardware assigned to prefill and decoding. If those conditions change, the chart alone gives you little basis for promising a response time on the support page.

## Follow one message

These times are invented for the exercise. Assume the events have been aligned to a common clock.

- 0 ms — the customer presses Send.
- 350 ms — the application finishes retrieval and sends the request upstream.
- 1,100 ms — the application receives the first chunk containing reply text.
- 1,800 ms — the browser paints those words for the first time.

The first 350 ms pass before the call leaves the application. The next 750 ms include network transit, queuing and model work. An application log alone cannot isolate prefill time. For another 700 ms the application has text that the customer cannot see. Even if we halved the middle interval, with everything else held constant the first words would still take 1,425 ms to appear.

## Try a control without a model

Have a test endpoint send three numbered text fragments at fixed intervals down [the same SSE response path](/blog/streaming-llm-responses-spring-boot-sse/). Record when the application writes each fragment, when the browser receives it and when it appears on screen. Ignore heartbeats when timing the first text.

If the application spaces its writes out but the browser receives all three together, check buffering along the route. If the browser receives them separately but paints them together, check when the page schedules a render. A customer would describe both experiences the same way. “I waited, then a whole paragraph appeared at once.”
