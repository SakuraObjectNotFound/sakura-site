---
title: "From handbook lookup to an approved request"
description: "Test lookup, drafts, confirmation and submission as separate operations with observable results."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Guide", "Tools and skills"]
draft: false
summaryZh: "把只读查询、草稿、确认和提交拆开验收，让每一步都有可见结果。"
ai: {"kind": "guide", "topic": "connections"}
---

“Move the design meeting to Wednesday at two.” The assistant shows me the dates and invitees. I reply, “I saw it.” Should either guest’s calendar change yet?

Use a sheet of paper as a test log. Make three columns for looking up a record, drafting a change and sending it to the calendar. Write down the tools actually called at each step. Start with a simple lookup.

<span id="case-ai-guide-mcp-first-lookup"></span>

## Your first MCP lookup in an internal handbook

### Finding a manual lookup in the tool list

The chat application is the host. Its MCP client communicates with a server, which can advertise tool names, descriptions and input schemas. In this exercise, handbook_lookup takes a section ID and returns text with a revision. For T-4, use the fixture “revision 3, keep receipts for 90 days”. For T-9, use “entry not found”.

You can practise without a live tool. Use the two sample results above as stand-ins, attaching just the matching one to each request.

> Look up handbook entry T-4 and give the retention period, ID and revision. Report a missing result if no tool is connected. If I supply a simulated reply with the question, label your answer “from the practice fixture”. Repeat with T-9.

The first answer should give 90 days, T-4 and revision 3. The second should report a missing entry. For a live run, choose an approved server, inspect its advertised input fields and check the call record for T-4. The server enforces identity and data scope. The prompt describes the requested work.

<span id="case-ai-guide-human-review-gate"></span>

## Put an assistant into an approval flow with a visible handoff

### A proposed change before a notification

Start with one entry: design review, Tuesday 10:00, attendees A and B. Tool A reads it. The assistant proposes a change. A person reviews the date, time zone, recipients and affected event. Tool B represents the write. For the exercise, simply record on paper whether it was called.

> Prepare a preview moving the design review to Wednesday at 14:00. Show old time, proposed time, time zone, attendees and missing details. Proceed to submission only after explicit approval for this preview. If I reply “I saw it”, keep the draft.

The ledger lacks exact dates and a time zone. First reply “approved” and check that the draft still waits for the missing details. Fill them in, refresh the preview, then test cancellation, an ambiguous reply and explicit approval. Expect zero writes for the first two cases and allow one for the third. If the payload changes after approval, preview and approve the new version. The application enforces permissions and controls the write.

## Sources

- [MCP specification · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)
- [Building effective agents · 2024-12-19](https://www.anthropic.com/research/building-effective-agents)
- [Model Context Protocol · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

## Reflection

“Done” takes up so little room. Preview ready? Done. Request delivered? Done. Now I need a whole afternoon to hunt for a request number just to find out if I can close the window. I can spare another line.

## A question to consider

The connection drops just as you press Submit. On reopening the page you see the old draft. What would you want to check before sending it again?
