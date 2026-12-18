---
title: "Which MCP client did the supplier select?"
description: "Trace MCP client selection with two distinct test directories and verify which context reaches the call."
pubDate: 2026-09-26
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "用两个可区分的测试目录追踪 MCP 客户端选择，核对调用时实际使用的上下文。"
---

LangChain4j 1.20.1 allowed parameters on methods annotated with @McpClientSupplier. An application that selects a catalogue per tenant can now test how it obtains the client for a particular call. [langchain4j/langchain4j 1.20.1 · 2026-09-25](https://github.com/langchain4j/langchain4j/releases/tag/1.20.1)

## Give each directory a distinct marker

Create two in-memory test clients. Have each advertise a single read-only tool under a different name. Request the catalogue with contexts A, B and A again. Record the supplier argument and returned tool name each time. The third result should return to A. Try an empty context separately and assert the behaviour your application promises there. Local fake catalogues suffice for the entire exercise.

## Reflections

If both clients expose identically named tools, a snapshot can pass even when the wrong client was selected. Distinct fixture names give the three calls a visible signature.

## A question to consider

Which other client settings need to travel with the call context?
