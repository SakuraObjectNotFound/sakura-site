---
title: "Attributing a prompt-cache hit to the right request"
description: "LangChain4j 1.22.0 added automatic prompt caching and cache TTL support to its Anthropic integration on October 8. Similar-looking templates alone do not establish a billed cache hit."
pubDate: 2026-10-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-08", "source": "https://github.com/langchain4j/langchain4j/releases/tag/1.22.0", "publisher": "langchain4j"}
tags: ["AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "10 月 8 日的 LangChain4j 1.22.0 在 Anthropic 集成里增加了自动提示词缓存和 TTL 支持。模板相似度不能直接替代服务方返回的用量字段。"
---

Archive date 2026-10-09. First published on 2026-12-12.

## What changed in this release
LangChain4j 1.22.0 added automatic prompt caching and cache TTL support to its Anthropic integration on October 8. Similar-looking templates alone do not establish a billed cache hit.

## A check for your own project
Send a fixed-prefix request, one that changes only the final question, and one with a changed prefix. Record model, prefix revision, write and read usage, and timestamp. Include elapsed time when testing expiry.

This is a proposed acceptance exercise. Record the result on the model, dependencies and device you deploy.

## Sources and further reading
- [2026-10-08 · langchain4j 1.22.0](https://github.com/langchain4j/langchain4j/releases/tag/1.22.0)
- [Checking ONNX IR and operator-set compatibility separately](/blog/ai-release-onnx-v1-23-0/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
A template can span model versions and expiry windows. I would capture usage per request before aggregating by template.

## A question to consider
If a request is retried, how should the two cache read and write records enter the cost ledger?
