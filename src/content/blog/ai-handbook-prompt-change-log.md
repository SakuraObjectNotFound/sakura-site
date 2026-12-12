---
title: "Keep a reviewable record of a one-word prompt change"
description: "When editing a ticket-classification prompt, keep the input and both outputs so you can identify which tickets changed class."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "handbook"}
tags: ["AI Pink Book", "AI"]
featured: false
draft: false
summaryZh: "改工单分类提示时，保留原输入、旧输出和新输出，可以知道改动究竟影响了哪类票。"
---

## A working method

An old prompt labels every follow-up as urgent. A revision requires an explicit service interruption. Gather a polite reminder, a genuine interruption and one message containing both. Ask the process owner to label them. Run both prompts with the same model configuration and mark the changed classifications. Track run-to-run variation separately.

[Instruction-Following Eval · 2023-11-14](https://arxiv.org/abs/2311.07911v1)

[AI Pink Book](/ai/handbook/)

## Reflections

I would keep the mixed message in the regression set. When someone shortens the prompt, it reveals whether the priority order still survives.

## A question to consider

If reviewers disagree on the mixed message, which would you revise first, the label definition or the prompt?
