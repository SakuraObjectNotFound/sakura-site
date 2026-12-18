---
title: "Checking that an image request reaches Spring AI metrics"
description: "Use an isolated MeterRegistry to compare image generation metrics with actual calls."
pubDate: 2026-11-21
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "spring-ai"]
featured: false
draft: false
summaryZh: "用独立的 MeterRegistry 记录一次图片生成请求，核对监控指标和实际调用次数。"
---

Spring AI 2.0.3 fixed missing Micrometer metrics for images. Receiving an image proves the request reached the caller. The monitoring path has a separate result to verify. [spring-projects/spring-ai v2.0.3 · 2026-11-20](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.3)

## Trace one image request through the metrics

Attach an isolated MeterRegistry and snapshot it before and after an image request. Replace the remote provider with a local fixed response, keeping the application’s model client on the call path. Compare changed meter names, labels and counts, then repeat the same request. Base the assertion on the meter the installed version actually emits.

## Reflections

A full prompt in a label can create a new time series for every request. Repeating the check with different text gives you a chance to spot growing cardinality.

## A question to consider

What does your dashboard need to know about the task behind an image request?
