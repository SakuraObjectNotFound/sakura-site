---
category: "technology"
weight: 17
titleEn: "Reading a DeepInfer Benchmark While the User Waits for the First Word"
titleZh: "读 DeepInfer 基准，为什么用户还要等第一个字？"
descriptionEn: "Four timestamps in a worked example put the first words on screen at 1.8 seconds. How much of that wait can the application logs explain?"
descriptionZh: "拿一组假设数据给流式回复记四个时间点。第一段文字出现前的 1.8 秒，哪些等候能从应用日志里看出来？"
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
authorNoteEn: "I could happily spend all afternoon studying tokens per second. Put me in the customer’s seat and I want to know why the app got the text at 1,100 ms and I still had a blank bubble for the next 700. Those 700 ms deserve a column of their own."
authorNoteZh: "看跑分，我能对着每秒多少词元琢磨半天。换我在客服框里等，正文第 1100 毫秒就到应用了，怎么还得盯着空白过完接下来的 700 毫秒？这 700 毫秒也配在表里占一格。"
questionEn: "The browser receives the text at 1,120 ms and paints it at 1,800 ms. A colleague charges the entire last 700 ms to the network. How many milliseconds can you take off that bill straight away? Did the browser spend all of that time painting text?"
questionZh: "浏览器在第 1120 毫秒收到了正文，第 1800 毫秒才画出来。同事把最后这 700 毫秒全记在网络头上。拿这张时间表去找他，至少能替网络划掉多少毫秒？划掉的这段就全是画字的工夫吗？"
publicDomain: false
---

## The question a throughput table leaves open

Suppose a system produces a hundred tokens per second. Does that mean the first word appears a hundredth of a second after you press Send? Throughput counts how much work gets done in a period of time. The person in the chat window is waiting for the first sign of a reply.

The [DeepInfer project notes](https://github.com/deepseek-ai/DeepInfer) describe what the offline release supports and what a complete service still needs, including a KV cache system for reusing context. When reading a comparison in the [deployment Q&A](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md), jot down the input length, concurrent request count and hardware assigned to prefill and decoding. If those conditions change, the chart alone gives you little basis for promising a response time on the support page.

## Follow one message

These times are invented for the exercise. Assume the events have been aligned to a common clock.

- 0 ms — the customer presses Send.
- 350 ms — the application finishes retrieval and sends the request upstream.
- 1,100 ms — the application receives the first chunk containing reply text.
- 1,800 ms — the browser paints those words for the first time.

Subtract consecutive timestamps. The app spends 350 ms preparing the request. From sending it to receiving text takes 1,100 − 350 = 750 ms. The model has to process the input before it generates a reply. That work is called prefill. Network travel and queuing share those 750 ms, so these timestamps can’t tell you how long prefill took.

One wait is easy to miss. The application has the text and the screen stays blank for another 1,800 − 1,100 = 700 ms. Halve the middle interval and leave the others alone. The user still waits 350 + 375 + 700 = 1,425 ms.

## Try a control without a model

You can investigate the last 700 ms with the model out of the loop. Server-sent events (SSE) let a server send a sequence of messages over one response. Have a test endpoint send three numbered text fragments at fixed intervals down [the same SSE response path](/blog/streaming-llm-responses-spring-boot-sse/). Record when the application writes each fragment, when the browser receives it and when it appears on screen. Ignore heartbeats when timing the first text.

If the application spaces its writes out but the browser receives all three together, check buffering along the route. If the browser receives them separately but paints them together, check when the page schedules a render. A customer would describe both experiences the same way. “I waited, then a whole paragraph appeared at once.”
