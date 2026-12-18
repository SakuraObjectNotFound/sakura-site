---
title: "A work sample for a Java engineer integrating a read-only tool"
description: "Test a read-only stock tool against a known inventory count and compare tool output, wording and error handling."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "roles"}
tags: ["Role Skills", "AI"]
featured: false
draft: false
summaryZh: "给只读库存工具准备一个已知数量的商品，核对工具返回、模型表述与异常处理。"
updatedDate: "2026-12-18"
---

## A checkable stock record for P-12

The fixture has eight units of SKU P-12. Supply a tool definition, a call record carrying a request ID and three tests. Check the eight-unit result, an explicit unknown-item outcome and a timeout response that retains the request ID. A basic submission replays all three branches. A stronger one lets a colleague trace a different SKU to its source using the same records.

[MCP · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

[Role Skills](/ai/roles/)

## Reflections

I would have the reviewer change the SKU during the handover. A rehearsed success path reveals little about how independently the next engineer can work.

## A question to consider

If the service can return an hour-old cached quantity, how should a timeout response express its age?
