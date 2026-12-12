---
title: "Replay a tool call that crosses midnight"
description: "A meeting assistant needs the calendar's time zone before it looks up a local date."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
draft: false
summaryZh: "会议助手查一个本地日期之前，需要先把时刻与日历所属的时区对齐。"
---

## Exercise and reference answer

The input is 2026-02-03T17:30:00Z and the calendar uses UTC+08:00. Work out the local date, then construct the date argument for a schedule lookup. The local time is 01:30 on 4 February, giving 2026-02-04. Retain the original instant and zone for replay. Try 15:59Z next; the local date returns to 3 February.

[MCP · Tools · 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

[AI Practice Lab](/ai/lab/)

## Reflections

This tiny case exposes an easy error to miss. The argument can have exactly the required shape while referring to the wrong day.

## A question to consider

If the calendar and the requester use different zones, which two dates should the interface show?
