---
title: "Replay a tool call that crosses midnight"
description: "Two time zones both say “tomorrow.” Do they mean the same date? Replay a calendar tool call with pencil and paper."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
draft: false
summaryZh: "两个时区都说「明天」，说的是同一天吗？在纸上重放会议助手的一次日历查询。"
updatedDate: "2026-12-18"
---

## One instant on two calendars

The input is 2026-02-03T17:30:00Z and the calendar uses UTC+08:00. Work out the local date, then construct the date argument for a schedule lookup. The local time is 01:30 on 4 February, giving 2026-02-04. Retain the original instant and zone for replay. Try 15:59Z next; the local date returns to 3 February.

[MCP · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

[AI Practice Lab](/ai/lab/)

## Reflections

This tiny case exposes an easy error to miss. The argument can have exactly the required shape while referring to the wrong day.

## A question to consider

If the calendar and the requester use different zones, which two dates should the interface show?
