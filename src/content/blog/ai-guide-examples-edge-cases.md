---
title: "Teach a prompt the boundary between a fault and a feature request"
description: "Give an assistant two easily confused ticket examples and check its classifications on unseen sentences. The exercise only needs text chat."
pubDate: 2026-05-08
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "prompts"}
tags: ["AI Guide", "Prompting"]
featured: false
draft: false
summaryZh: "三种工单标签，先给两个容易混淆的例子，再用没有示范过的句子验收。全程只需要文本对话。"
---

Archive date 2026-05-08. First published here on 2026-12-12.

## Prepare the exercise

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
