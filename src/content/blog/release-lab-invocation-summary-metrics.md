---
title: "Reconciling an invocation summary with individual AI events"
description: "Match summaries to individual events by request ID to avoid double-counting a model call."
pubDate: 2026-10-29
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "用请求编号对应汇总事件与调用明细，避免把同一次模型请求重复计入报表。"
---

LangChain4j 1.23.0 added AiServiceInvocationSummaryEvent to collect events for one AI Service invocation. A monitoring consumer that reads both streams has two opportunities to count the same action. [langchain4j/langchain4j 1.23.0 · 2026-10-28](https://github.com/langchain4j/langchain4j/releases/tag/1.23.0)

## Match a summary with its underlying events

Prepare two invocations with distinct identifiers. One answers directly and the other calls a local tool before answering. Have a test listener retain individual events and the invocation summary. Group by run and verify zero tool executions in the first group and one in the second. Compute counts independently from both views, then choose a single source for the displayed total.

## Reflections

A grand total of one tool call can pass even if that call is credited to the wrong request. Checking both groups makes the mix-up visible.

## A question to consider

How should your page represent an invocation whose summary arrives late?
