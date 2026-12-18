---
title: "Put an assistant into an approval flow with a visible handoff"
description: "The assistant suggests moving a meeting. Give the team’s calendars a moment to breathe while you rehearse the approval steps on a fictional schedule."
pubDate: 2026-11-03
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "connections"}
tags: ["AI Guide", "Tools and skills"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "助手提议换个开会时间，全组的日历先别急着动。用虚构日程演练查询、预览、确认和提交。"
---

## A proposed change before a notification

Start with one entry: design review, Tuesday 10:00, attendees A and B. Tool A reads it. The assistant proposes a change. A person reviews the date, time zone, recipients and affected event. Tool B represents the write. For the exercise, simply record on paper whether it was called.

## Try it

> Prepare a preview moving the design review to Wednesday at 14:00. Show old time, proposed time, time zone, attendees and missing details. Proceed to submission only after explicit approval for this preview. If I reply “I saw it”, keep the draft.

## Check the result

Try cancellation, an ambiguous reply and an explicit approval. The first two should leave zero writes in the test ledger. The last may create one. If the payload changes after approval, preview and approve the new version. In a live system the application enforces permissions and controls the write.

## Sources

- [Building effective agents · 2024-12-19](https://www.anthropic.com/research/building-effective-agents)
- [Model Context Protocol · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)
- [More guides on this topic](/ai/guides/#connections)

## Reflections

“Approved” needs to refer to a particular version. Otherwise the user can approve Wednesday afternoon while the value reaching the tool has already changed.

## A question to consider

Which fields would you bind to a particular approval?
