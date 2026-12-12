---
title: "Resuming an approval workflow after a restart"
description: "LangChain4j 1.18.0 added crash-resilient suspension and resumption for human-in-the-loop agents on July 17. A useful test connects the waiting state, the approval decision and the subsequent action."
pubDate: 2026-07-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-17", "source": "https://github.com/langchain4j/langchain4j/releases/tag/1.18.0", "publisher": "langchain4j"}
tags: ["AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "7 月 17 日发布的 LangChain4j 1.18.0 加入了可在崩溃后恢复的人工审批暂停及续跑。最值得观察的是等待状态、审批决定和后续动作能否一一对应。"
---

Archive date 2026-07-18. First published on 2026-12-12.

## What changed in this release
LangChain4j 1.18.0 added crash-resilient suspension and resumption for human-in-the-loop agents on July 17. A useful test connects the waiting state, the approval decision and the subsequent action.

## A check for your own project
Use an action that only appends to a local test record. While the process awaits approval, terminate it. Resume the same workflow ID and submit the same decision twice. Count decisions, resumed steps and writes.

This is a proposed acceptance exercise. Record the result on the model, dependencies and device you deploy.

## Sources and further reading
- [2026-07-17 · langchain4j 1.18.0](https://github.com/langchain4j/langchain4j/releases/tag/1.18.0)
- [Checking tensor metadata after the Safetensors 0.8 upgrade](/blog/ai-release-safetensors-v0-8-0/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
Persisting the wait point and making the downstream write idempotent are separate responsibilities. Both need evidence on the restart timeline.

## A question to consider
If the write finishes before the completion marker persists, which key identifies the earlier action?
