---
title: "The July MCP specification moves to a stateless protocol core"
description: "The MCP project published its July 28 specification with a stateless protocol core, cacheable list results and updated SDKs. Applications still need to decide where their business state belongs."
pubDate: 2026-07-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://blog.modelcontextprotocol.io/posts/2026-07-28/", "publisher": "Model Context Protocol"}
tags: ["AI News", "Model Context Protocol"]
featured: false
draft: false
summaryZh: "MCP 项目发布 2026-07-28 正式规范，包含无状态协议核心、可缓存的列表结果和更新后的 SDK。应用自己保存的业务状态仍需要有明确的归属。"
---

Event date 2026-07-28. First published here on 2026-12-12.

## What happened

The MCP project published its July 28 specification with a stateless protocol core, cacheable list results and updated SDKs. Applications still need to decide where their business state belongs. [Model Context Protocol · 2026-07-28](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

## A workplace example

Take a read-only ticket lookup. Pass A-17 as an input to the call and repeat it over a fresh connection. Both requests should identify the same ticket. A lookup scoped to a user still needs the server-approved identity context. Reusing a connection answers a different question.

[More AI news from this month](/ai/news/#m-2026-07)

## Reflections

I would draw three objects on paper: connection, request and ticket. Each has its own lifetime and deserves its own identifier in the log.

## A question to consider

Which state do you expect to survive a tool reconnect?
