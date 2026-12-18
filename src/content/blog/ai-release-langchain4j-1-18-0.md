---
title: "Resuming an approval workflow after a restart"
description: "The approver stepped out for coffee and the process restarted. See what LangChain4j 1.18.0 remembers when they get back."
pubDate: 2026-07-18
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
ai: {"kind": "news", "eventDate": "2026-07-17", "source": "https://github.com/langchain4j/langchain4j/releases/tag/1.18.0", "publisher": "langchain4j"}
tags: ["AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "审批人去喝杯水，进程先重启了。用 LangChain4j 1.18.0 看看回来后谁还记得要批什么。"
---

LangChain4j 1.18.0 added crash-resilient suspension and resumption for human-in-the-loop agents on July 17. A useful test connects the waiting state, the approval decision and the subsequent action.

## One approval delivered twice

Use an action that only appends to a local test record. While the process awaits approval, terminate it. Resume the same workflow ID and submit the same decision twice. Count decisions, resumed steps and writes.

For a duplicate approval, look for two deliveries, one effective decision and one business write. Count each separately to expose replays.

## Sources and further reading
- [2026-07-17 · langchain4j 1.18.0](https://github.com/langchain4j/langchain4j/releases/tag/1.18.0)
- [Checking tensor metadata after the Safetensors 0.8 upgrade](/blog/ai-release-safetensors-v0-8-0/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
Persisting the wait point and making the downstream write idempotent are separate responsibilities. Both need evidence on the restart timeline.

## A question to consider
If the write finishes before the completion marker persists, which key identifies the earlier action?
