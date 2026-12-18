---
title: "Checking the finish reason at the end of a Spring AI stream"
description: "Keep the last events of a stream to see when final text and the finish reason arrive."
pubDate: 2026-03-27
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "spring-ai"]
featured: false
draft: false
summaryZh: "保留流式响应的末尾事件，检查最后一段正文与结束原因分别在何时到达。"
---

Spring AI 1.0.5 fixed propagation of finishReason in streaming operations. Once the final word is on screen, an application may still need to know whether the answer finished normally or reached an output limit. [spring-projects/spring-ai v1.0.5 · 2026-03-26](https://github.com/spring-projects/spring-ai/releases/tag/v1.0.5)

## After the final text fragment

Replay two streams through a local test provider. Give them identical visible text and different terminal reasons. Let the application assemble the text normally and retain terminal metadata separately. Assert that the texts match and that their reasons differ. Then try a stream that the local service drops midway and inspect the status shown in the UI.

## Reflections

A consumer that keeps only chunks with non-empty text can drop a terminal event carrying metadata alone. Even perfectly assembled prose cannot recover that information.

## A question to consider

Which terminal reason should make a continue-generation button appear?
