---
title: "Your first MCP lookup in an internal handbook"
description: "One handbook, one read-only lookup and a cast of four. Follow the host, client, server and tool through a first MCP request."
pubDate: 2026-03-11
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "connections"}
tags: ["AI Guide", "Tools and skills"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "一本手册，一次只读查询，为什么来了四个角色？跟着 MCP 的主机、客户端、服务器和工具走完第一趟。"
---

## Finding a manual lookup in the tool list

The chat application is the host. Its MCP client communicates with a server, which can advertise tool names, descriptions and input schemas. In this exercise, handbook_lookup takes a section ID and returns text with a revision. For T-4, use the fixture “revision 3, keep receipts for 90 days”. For T-9, use “entry not found”.

## Try it

> Look up handbook entry T-4 and give the retention period, ID and revision. Report a missing result if no tool is connected. If I supply the simulated reply below, label your answer “from the practice fixture”. Repeat with T-9.

## Check the result

The first answer should give 90 days, T-4 and revision 3. The second should report a missing entry. For a live run, choose an approved server, inspect its advertised input fields and check the call record for T-4. The server enforces identity and data scope. The prompt describes the requested work.

## Sources

- [MCP specification · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)
- [More guides on this topic](/ai/guides/#connections)

## Reflections

A reader can act more confidently when the answer identifies whether it came from a fixture or a fresh handbook lookup.

## A question to consider

If T-4 changes to revision 4 today, where can a reader see which revision the answer used?
