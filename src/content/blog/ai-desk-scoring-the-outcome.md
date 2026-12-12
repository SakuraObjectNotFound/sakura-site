---
title: "Which part of an agent run should earn the score?"
description: "Anthropic published a guide to evaluating agents that distinguishes a task, an individual trial and the grader. For an assistant that uses tools, the resulting state of the work can be graded directly."
pubDate: 2026-01-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-09", "source": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents", "publisher": "Anthropic"}
tags: ["AI News", "Anthropic"]
featured: false
draft: false
summaryZh: "Anthropic 发布了智能体评测指南，区分了测试任务、重复试跑和评分器。对于能操作工具的助手，最终留下的工作结果也可以成为评分对象。"
---

Event date 2026-01-09. First published here on 2026-12-12.

## What happened

Anthropic published a guide to evaluating agents that distinguishes a task, an individual trial and the grader. For an assistant that uses tools, the resulting state of the work can be graded directly. [Anthropic · 2026-01-09](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

## A workplace example

A colleague asks an assistant to record a repair. The assistant replies that the job is logged, but the test register contains zero tickets. A grader looking at the wording could pass the reply. Reading the register catches the omission. Repeating the request gives you a way to distinguish a dependable outcome from a lucky run.

[More AI news from this month](/ai/news/#m-2026-01)

## Reflections

I would write down “exactly one ticket in the register” first. Once that condition is explicit, the length of the acknowledgement matters much less.

## A question to consider

Which task in your day leaves an outcome you can inspect outside the chat?
