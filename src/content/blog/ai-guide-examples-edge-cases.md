---
title: "Teach a prompt the boundary between a fault and a feature request"
description: "“Where’s that button?” could be a bug or a wish. Teach three ticket labels with two tricky examples, then try a fresh sentence."
pubDate: 2026-05-08
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "prompts"}
tags: ["AI Guide", "Prompting"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "「怎么还没有这个按钮」算故障还是建议？给三个工单标签配两道边界题，再换一句没练过的来考。"
---

## Two export tickets with different diagnoses

Define three labels: fault, feature request and insufficient information. “Export worked yesterday and fails today” is a fault. “Please add PDF export” is a feature request. Both mention export. The distinction is whether a capability expected to work has failed. Set aside your check cases until the prompt is ready.

## Try it

> Choose one label for each new ticket and quote the words that determine it. Use “insufficient information” when the evidence is incomplete. Examples: export worked yesterday and fails today → fault; please add PDF support → feature request. Classify: (1) How do I export? (2) This account could save last night and reports an error today.

## Check the result

Under these three labels, the first ticket supplies too little evidence for a fault or a new feature. The second describes a change from working to failing. If the real service desk has a how-to category, assign the first ticket there and update both the examples and the answer key.

## Sources

- [Brown et al. · Few-shot learning · 2020-05-28](https://arxiv.org/abs/2005.14165)
- [More guides on this topic](/ai/guides/#prompts)

## Reflections

Two examples that share vocabulary but deserve different labels make a classification boundary visible.

## A question to consider

Which two labels in your own queue share a misleading keyword?
