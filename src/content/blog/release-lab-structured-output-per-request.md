---
title: "Switching native structured output between calls"
description: "Alternate structured responses and prose on one Spring AI client and test whether settings leak across requests."
pubDate: 2026-03-27
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "spring-ai"]
featured: false
draft: false
summaryZh: "在同一个 Spring AI 客户端交替请求对象和自由文本，检查单次配置是否影响下一次调用。"
---

Spring AI 1.1.4 added the ability to disable native structured output dynamically. When one route returns an object and another writes free text, verify which settings each request actually sends. [spring-projects/spring-ai v1.1.4 · 2026-03-26](https://github.com/spring-projects/spring-ai/releases/tag/v1.1.4)

## Alternate structured and free-text requests

Make three calls through the same test client: extract a name and city, write a greeting, then extract a name and city again. Capture the serialized requests at a local endpoint for your chosen provider. The first and last should carry your provider-specific structured-output setting. The middle one should follow your free-text contract. Check object decoding and plain-text presentation separately.

## Reflections

The third call answers a question the second cannot: does a temporary choice leak into the next request? A perfectly good greeting can conceal that leak.

## A question to consider

Where would you test a provider that supports only part of your structured-output contract?
