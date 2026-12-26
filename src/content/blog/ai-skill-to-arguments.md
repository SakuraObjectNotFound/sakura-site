---
title: "From a skill to a checked tool call"
description: "Trace a missing warehouse ID through instructions, a tool contract and required fields."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Glossary", "AI"]
draft: false
summaryZh: "用一张缺少仓库编号的查询单，区分任务说明、工具契约和必填字段。"
ai: {"kind": "glossary"}
---

Give the assistant stock-check instructions that require a warehouse. The tool accepts product and warehouse IDs. Ask “How many P7s are left?” and then add “in East”. Compare whether the tool ran, which fields arrived and who requested the missing information.

## Four inputs for one check sheet

Give East the ID E1 and West W1. The tool requires a nonempty product ID and an enumerated warehouse. Try this on paper before connecting a service.

| User input | Next step | Successful lookups |
| --- | --- | --- |
| P7 | Ask for a warehouse | 0 |
| P7 and a blank warehouse | Request a value | 0 |
| P7, North | Show available choices | 0 |
| P7, East | Query P7 and E1 | 1 |

Add a location with ID E2 and the same display name, East, and include E2 in the allowed IDs. Row four now needs a follow-up. Which store? Check separately whether the warehouse ID is present, whether it is an allowed value and whether this user can access the store.

<span id="case-ai-glossary-agent-skill"></span>

## What belongs in an agent skill

An agent skill packages instructions for a recurring task. Its SKILL.md file describes when and how to use it. Examples and scripts can travel alongside it.

Try writing the stock Skill in two sentences. “When asked how many units are left, identify the product and warehouse. If the name matches several warehouses, ask for the location.” Test “How many P7 units are left at East?” and “What does stock mean?” Only the first calls for a lookup.

[Anthropic · Agent Skills · 2025-10-16](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)

<span id="case-ai-glossary-tool-schema"></span>

## Reading an MCP tool definition

MCP lets an assistant read descriptions of tools provided by a server. For the stock lookup, the description specifies two input names, their types and whether they are required. The request supplies P7 and E1. The number of units left comes from the warehouse reply.

Consider a museum tool called lookup_hours. Its schema requires a date string. The caller supplies 2026-01-08 and the service returns that day's opening hours. Write the definition, actual arguments and returned hours on separate lines. The definition helps construct the call. The service record determines whether the museum is closed.

[MCP · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

<span id="case-ai-glossary-schema-required"></span>

## What a required field guarantees

In JSON Schema, required lists the properties an object must contain. The schema for each property determines what values it may take.

Require an `owner` key and allow a string or `null`. For “scheduled, assignment pending”, use `{"owner":null}`. An empty object `{}` omits the field. `{"owner":""}` satisfies the string constraint here but misses the agreed representation of a pending assignment. Try a made-up name too. Only a comparison with the source exposes that error. All four examples parse as JSON. Check field constraints and evidence separately.

[OpenAI · 2024-08-06](https://openai.com/index/introducing-structured-outputs-in-the-api/)

## Reflection

“East warehouse.” My finger’s already on Enter. I nearly forgot to ask which branch. Have the sender and receiver write down the warehouse ID independently. Turn the slips over and see what that one skipped question was worth.

## A question to consider

Each full record must include `owner`. Lin had the job, but the assignment has been withdrawn and nobody has taken over. What value belongs in `owner` now? If the receiver only overwrites fields it gets, whose name might survive an omission?
