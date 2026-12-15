---
title: "A work sample for a Java engineer integrating a read-only tool"
description: "A missing stock count could mean an unknown item or a sleepy service. Replay success, missing products and timeouts in Java."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "roles"}
tags: ["Role Skills", "AI"]
featured: false
draft: false
summaryZh: "库存查不到，可能没这件货，也可能服务还没睡醒。用 Java 重放成功、查无商品和超时三种结果。"
---

## Assignment and acceptance criteria

The fixture has eight units of SKU P-12. Supply a tool definition, a call record carrying a request ID and three tests. Check the eight-unit result, an explicit unknown-item outcome and a timeout response that retains the request ID. A basic submission replays all three branches. A stronger one lets a colleague trace a different SKU to its source using the same records.

[MCP · Tools · 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

[Role Skills](/ai/roles/)

## Reflections

I would have the reviewer change the SKU during the handover. A rehearsed success path reveals little about how independently the next engineer can work.

## A question to consider

If the service can return an hour-old cached quantity, how should a timeout response express its age?
