---
title: "Reconciling an invocation summary with individual AI events"
description: "LangChain4j 1.23.0 added AiServiceInvocationSummaryEvent to collect events for one AI Service invocation. A monitoring consumer that reads both streams has two opportunities to count the same action."
pubDate: 2026-10-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "LangChain4j 1.23.0 加入 AiServiceInvocationSummaryEvent，可汇集一次 AI Service 调用的事件。监控同时消费明细与汇总时，同一次动作可能会记两遍。"
---

Archive date 2026-10-29. First published here on 2026-12-12.

LangChain4j 1.23.0 added AiServiceInvocationSummaryEvent to collect events for one AI Service invocation. A monitoring consumer that reads both streams has two opportunities to count the same action. [langchain4j/langchain4j 1.23.0 · 2026-10-28](https://github.com/langchain4j/langchain4j/releases/tag/1.23.0)

## Try it in your project

Prepare two invocations with distinct identifiers. One answers directly and the other calls a local tool before answering. Have a test listener retain individual events and the invocation summary. Group by run and verify zero tool executions in the first group and one in the second. Compute counts independently from both views, then choose a single source for the displayed total.

## Reflections

A grand total of one tool call can pass even if that call is credited to the wrong request. Checking both groups makes the mix-up visible.

## A question to consider

How should your page represent an invocation whose summary arrives late?
