---
title: "Which MCP client did the supplier select?"
description: "Two tool directories sit open. Which one did the MCP client actually read? LangChain4j 1.20.1 allowed parameters on methods annotated with @McpClientSupplier. An application that selects a catalogue per tenant can now test how it obtains the client for a particular call."
pubDate: 2026-09-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "两个目录长得很像，MCP 客户端到底翻了哪本？LangChain4j 1.20.1 允许带 @McpClientSupplier 的方法接收供应器参数。应用按租户选择工具目录时，可以直接验证选择发生在哪次调用上。"
---

LangChain4j 1.20.1 allowed parameters on methods annotated with @McpClientSupplier. An application that selects a catalogue per tenant can now test how it obtains the client for a particular call. [langchain4j/langchain4j 1.20.1 · 2026-09-25](https://github.com/langchain4j/langchain4j/releases/tag/1.20.1)

## Try it in your project

Create two in-memory test clients. Have each advertise a single read-only tool under a different name. Request the catalogue with contexts A, B and A again. Record the supplier argument and returned tool name each time. The third result should return to A. Try an empty context separately and assert the behaviour your application promises there. Local fake catalogues suffice for the entire exercise.

## Reflections

If both clients expose identically named tools, a snapshot can pass even when the wrong client was selected. Distinct fixture names give the three calls a visible signature.

## A question to consider

Which other client settings need to travel with the call context?
