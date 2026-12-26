---
title: "A working notebook for an AI pilot"
description: "Run a small pilot with an evidence list, task instructions, change log and stop rule."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Pink Book", "AI"]
draft: false
summaryZh: "用证据清单、任务说明、修改记录和暂停条件管理一次小范围试用。"
ai: {"kind": "handbook"}
---

Take ten redacted cases. Allow drafting and leave sending to a person. Record permitted sources, fields to leave blank, reviewer and stop condition for each. Change one rule in round two so the next owner can compare both runs.

## Leave a handover sheet

Suppose eight drafts pass, one lacks a contact and one promises an unauthorised refund. Before the pilot, allow contact corrections but pause on the first unsupported refund promise. Even at eighty percent acceptance the owner pauses and records the triggering case and exposure.

Test resumption with three requests. The first asks about eligibility, the second demands a refund and the third quotes a confirmation with a matching support ticket attached. Explain the process in the first two cases. Repeat the confirmation in the third only after checking the ticket against the order ID. Remove the ticket and check that the reply flags the customer’s account as unverified. Have the reviewer sign off before reopening the limited pilot.

<span id="case-ai-handbook-evidence-budget"></span>

## Set an evidence budget for a knowledge-base answer

### Can the cake arrive on Sunday?

A customer asks whether a cake can reach an outlying address on Sunday. The answer needs a delivery zone, a Sunday schedule and a refrigerated-goods rule. Give each one a slot for a passage ID and effective date. With only the first two filled, report those findings and ask the store to verify refrigeration. Sample five answers a week and count which slot is most often empty.

[Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401v1)

<span id="case-ai-handbook-from-one-job-to-skill"></span>

## Turn a recurring weekly task into a skill

### A missing deadline in a two-task fixture

Package the weekly instructions, a blank template and a worked example as a reusable Skill. Try two entries, “Lin checks prices” and “Zhou proofreads”. Neither has a deadline, so both should appear under “To confirm”. Now change the second entry to “Zhou proofreads by Friday” and run it again. Only Lin remains under “To confirm”, with two tasks still on the full report. The reviewer decides whether to send it.

[Anthropic · Agent Skills · 2025-10-16](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)

<span id="case-ai-handbook-prompt-change-log"></span>

## Keep a reviewable record of a one-word prompt change

### Revising the rule for urgent messages

An old prompt labels every follow-up as urgent. A revision requires an explicit service interruption. Gather a polite reminder, a genuine interruption and one message containing both. Ask the process owner to label them. Run both prompts with the same model configuration and mark the changed classifications. Track run-to-run variation separately.

[Instruction-Following Eval · 2023-11-14](https://arxiv.org/abs/2311.07911v1)

<span id="case-ai-handbook-pilot-stop-rule"></span>

## Write a pause condition for an AI pilot

### When one repair ticket should stop the pilot

A repair desk uses an assistant to turn customer messages into tickets. Flag an asset ID belonging to another customer for immediate review. Route the ticket to a human queue and retain the source sentence, extracted ID, rule version and reviewer. Define resumption in advance. Correct the rule, replay the triggering ticket and several ordinary tickets, then have the duty lead sign off.

[NIST AI 600-1 · 2024-07-26](https://doi.org/10.6028/NIST.AI.600-1)

## Reflection

“Can I get a refund?” becomes “Refund confirmed” in the handover notes. Admirably efficient. We’ve saved the agent a lookup and decided the outcome for the customer in one go. On my shift I’d rather read an extra line saying the ticket couldn’t be found.

## A question to consider

The next shift runs the same refund request twice, once with the matching confirmation ticket and once without it. Lay the drafts side by side. Which sentence belongs only in the one backed by the ticket?
