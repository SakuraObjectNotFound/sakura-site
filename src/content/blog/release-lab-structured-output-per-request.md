---
title: "Switching native structured output between calls"
description: "One client fills in a form and writes an essay on the next call. Spring AI 1.1.4 added the ability to disable native structured output dynamically. When one route returns an object and another writes free text, verify which settings each request actually sends."
pubDate: 2026-03-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "spring-ai"]
featured: false
draft: false
summaryZh: "同一位客户端，一会儿交表格，一会儿交作文。Spring AI 1.1.4 加入动态关闭原生结构化输出的能力。一个接口返回对象、另一个接口写自由文本时，值得检查两个请求的设置是否彼此独立。"
---

Spring AI 1.1.4 added the ability to disable native structured output dynamically. When one route returns an object and another writes free text, verify which settings each request actually sends. [spring-projects/spring-ai v1.1.4 · 2026-03-26](https://github.com/spring-projects/spring-ai/releases/tag/v1.1.4)

## Try it in your project

Make three calls through the same test client: extract a name and city, write a greeting, then extract a name and city again. Capture the serialized requests at a local endpoint for your chosen provider. The first and last should carry your provider-specific structured-output setting. The middle one should follow your free-text contract. Check object decoding and plain-text presentation separately.

## Reflections

The third call answers a question the second cannot: does a temporary choice leak into the next request? A perfectly good greeting can conceal that leak.

## A question to consider

Where would you test a provider that supports only part of your structured-output contract?
