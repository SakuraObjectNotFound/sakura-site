---
title: "The July MCP specification moves to a stateless protocol core"
description: "Run two independent lookups on the same document. Find which parameters must travel with each MCP request."
pubDate: 2026-07-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://blog.modelcontextprotocol.io/posts/2026-07-28/", "publisher": "Model Context Protocol"}
tags: ["AI News", "Model Context Protocol"]
featured: false
draft: false
summaryZh: "让两次独立的只读请求先后查同一份资料，检查哪些参数必须随每次 MCP 调用送达。"
updatedDate: "2026-12-18"
---

The MCP project published its July 28 specification with a stateless protocol core, cacheable list results and updated SDKs. Applications still need to decide where their business state belongs. [Model Context Protocol · 2026-07-28](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

## Exercise · Repeat the lookup

Take a read-only ticket lookup. Pass A-17 as an input to the call and repeat it over a fresh connection. Both requests should identify the same ticket. A lookup scoped to a user still needs the server-approved identity context. Reusing a connection answers a different question.

[More AI news from this month](/ai/news/#m-2026-07)

## Reflections

I would draw three objects on paper: connection, request and ticket. Each has its own lifetime and deserves its own identifier in the log.

## A question to consider

Which state do you expect to survive a tool reconnect?
