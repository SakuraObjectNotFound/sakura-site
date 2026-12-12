---
title: "Testing compensation when an approved tool call is cancelled"
description: "LangChain4j 1.25.0 added tool-call approval and policies to AI Services on December 10. The release also covers compensation on cancellation and rethrown errors. Approval, execution and compensation each have state."
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://github.com/langchain4j/langchain4j/releases/tag/1.25.0", "publisher": "langchain4j"}
tags: ["AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "12 月 10 日的 LangChain4j 1.25.0 为 AI Services 增加工具审批与策略，并记录了在取消或重新抛出错误时执行工具补偿的改动。审批、执行、补偿各有自己的状态。"
---

Archive date 2026-12-11. First published on 2026-12-12.

## What changed in this release
LangChain4j 1.25.0 added tool-call approval and policies to AI Services on December 10. The release also covers compensation on cancellation and rethrown errors. Approval, execution and compensation each have state.

## A check for your own project
Use an in-memory seat table in place of an external order. Run a rejected request, a successful approved request and a cancellation after reservation. Record reserves, releases, final availability and one shared call ID.

This is a proposed acceptance exercise. Record the result on the model, dependencies and device you deploy.

## Sources and further reading
- [2026-12-10 · langchain4j 1.25.0](https://github.com/langchain4j/langchain4j/releases/tag/1.25.0)
- [Checking which columns change during PaCA fine-tuning](/blog/ai-release-peft-v0-22-0/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
A cancellation in the UI says little about inventory. I would assert the final seat state and retain an identifier for retrying failed compensation.

## A question to consider
If the release succeeds but its acknowledgement is lost, what should a repeated compensation observe?
