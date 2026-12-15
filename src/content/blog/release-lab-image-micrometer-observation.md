---
title: "Checking that an image request reaches Spring AI metrics"
description: "The image arrived. The metrics ledger swears it never happened. Spring AI 2.0.3 fixed missing Micrometer metrics for images. Receiving an image proves the request reached the caller. The monitoring path has a separate result to verify."
pubDate: 2026-11-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "spring-ai"]
featured: false
draft: false
summaryZh: "图片到了，监控里却没这笔生意。Spring AI 2.0.3 修复了图片请求的 Micrometer 指标缺失。服务能返回图片，只说明用户收到了响应，运维图表还得单独验。"
---

Spring AI 2.0.3 fixed missing Micrometer metrics for images. Receiving an image proves the request reached the caller. The monitoring path has a separate result to verify. [spring-projects/spring-ai v2.0.3 · 2026-11-20](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.3)

## Try it in your project

Attach an isolated MeterRegistry and snapshot it before and after an image request. Replace the remote provider with a local fixed response, keeping the application’s model client on the call path. Compare changed meter names, labels and counts, then repeat the same request. Base the assertion on the meter the installed version actually emits.

## Reflections

A full prompt in a label can create a new time series for every request. Repeating the check with different text gives you a chance to spot growing cardinality.

## A question to consider

What does your dashboard need to know about the task behind an image request?
