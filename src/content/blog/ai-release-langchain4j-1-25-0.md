---
title: "Testing compensation when an approved tool call is cancelled"
description: "You pressed approve and immediately changed your mind. Trace the cancellation and check the cleanup in LangChain4j 1.25.0."
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://github.com/langchain4j/langchain4j/releases/tag/1.25.0", "publisher": "langchain4j"}
tags: ["AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "刚点同意就想撤回，工具跑到哪一步了？在 LangChain4j 1.25.0 里检查取消后该做的补偿。"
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
