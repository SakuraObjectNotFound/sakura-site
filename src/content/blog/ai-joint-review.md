---
title: "A joint AI acceptance review for product, editorial and Java teams"
description: "Review a numerical summary for usefulness, factual accuracy and fidelity to its tool result."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Role Skills", "AI"]
draft: false
summaryZh: "把一份带数字的摘要分别交给三个岗位，核对目标、事实和工具返回值。"
ai: {"kind": "roles"}
---

A sample report says “80 users want a restock and 12 units remain”. Product identifies the decision. Editorial checks whether 80 counts respondents or requests. Engineering checks whether 12 means on hand or available. Collect one piece of evidence from each before publication.

## Give each reviewer a different card

Product asks whether everyone can be promised shipping today. The survey has 80 respondents and 15 restock requests, at most one unit per person. The API reports 12 in stock with four reserved. Assume no other restrictions. Record facts independently before exchanging cards.

Eight units are available. If all fifteen order, the shortfall is seven. The draft treats all respondents as requesting a restock, and its count of 12 on hand leaves availability unclear. Distinguish restock requests from placed orders so the team can decide whether to buy or collect orders first. Clear the reservation as a control. Demand stays fixed and the potential shortfall falls to three.

<span id="case-ai-roles-product-owner"></span>

## A product manager’s acceptance test for AI summaries

### Whose name is missing from the minutes?

A meeting summary must retain a decision, an owner and a deadline. Prepare one complete note, one with an unassigned owner and one disagreement with no decision. Give each a reference answer and acceptable wording. Ask two reviewers to score independently. If one treats a suggestion as a decision, define what counts as adoption. A basic submission includes the three cases. A stronger one retains reviewer disagreements and rubric revisions.

[Instruction-Following Eval · 2023-11-14](https://arxiv.org/abs/2311.07911v1)

<span id="case-ai-roles-editor-evidence"></span>

## An editor’s work sample for checking an AI-written figure

### Eighty surveys and a choice of denominator

A practice table lists 80 survey responses in one quarter, 20 from new customers. The draft says “new customers grew by 25%”. Recompute 20/80 and identify it as a share. Rewrite the claim as “One quarter of these responses came from new customers.” Submit the original sentence, revision, numerator, denominator and row reference. For a second check, ask a colleague to recover the evidence with the row reference hidden.

[NIST AI 600-1 · 2024-07-26](https://doi.org/10.6028/NIST.AI.600-1)

<span id="case-ai-roles-java-integrator"></span>

## A work sample for a Java engineer integrating a read-only tool

### A checkable stock record for P-12

The fixture has eight units of SKU P-12. Supply a tool definition, a call record carrying a request ID and three tests. Check the eight-unit result, an explicit unknown-item outcome and a timeout response that retains the request ID. A basic submission replays all three branches. A stronger one lets a colleague trace a different SKU to its source using the same records.

[MCP · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

## Reflection

The warehouse can quite honestly report 12 units on hand. I would hesitate to promise a customer all 12. Four are reserved, leaving eight to sell. My three margin notes would spell out the decision due today, what the 15 respondents actually said and how many units can ship.

## A question to consider

Fifteen people want a restock. Four of the twelve units on hand are reserved, and you haven’t checked how many orders came in. A customer asks, “Can you ship them all today?” What would you say?
