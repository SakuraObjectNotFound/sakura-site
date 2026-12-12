---
title: "A work sample for a Java engineer integrating a read-only tool"
description: "Deliver a replayable stock lookup covering a successful response, an unknown product and a timeout."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "roles"}
tags: ["Role Skills", "AI"]
featured: false
draft: false
summaryZh: "交付一份可重放的查库存请求，演示成功、未知商品和服务超时三条路径。"
---

## Assignment and acceptance criteria

The fixture has eight units of SKU P-12. Supply a tool definition, a call record carrying a request ID and three tests. Check the eight-unit result, an explicit unknown-item outcome and a timeout response that retains the request ID. A basic submission replays all three branches. A stronger one lets a colleague trace a different SKU to its source using the same records.

[MCP · Tools · 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

[Role Skills](/ai/roles/)

## Reflections

I would have the reviewer change the SKU during the handover. A rehearsed success path reveals little about how independently the next engineer can work.

## A question to consider

If the service can return an hour-old cached quantity, how should a timeout response express its age?
