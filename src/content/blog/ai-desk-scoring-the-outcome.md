---
title: "Which part of an agent run should earn the score?"
description: "Count the repair tickets after the conversation ends and compare the ledger with the agent’s promise."
pubDate: 2026-01-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-09", "source": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents", "publisher": "Anthropic"}
tags: ["AI News", "Anthropic"]
featured: false
draft: false
summaryZh: "对话结束后，维修单究竟建了几张？用业务记录核对智能体的承诺。"
updatedDate: "2026-12-18"
---

Anthropic published a guide to evaluating agents that distinguishes a task, an individual trial and the grader. For an assistant that uses tools, the resulting state of the work can be graded directly. [Anthropic · 2026-01-09](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

## Exercise · Look up a repair ticket

A colleague asks an assistant to record a repair. The assistant replies that the job is logged, but the test register contains zero tickets. A grader looking at the wording could pass the reply. Reading the register catches the omission. Repeating the request gives you a way to distinguish a dependable outcome from a lucky run.

[More AI news from this month](/ai/news/#m-2026-01)

## Reflections

I would write down “exactly one ticket in the register” first. Once that condition is explicit, the length of the acknowledgement matters much less.

## A question to consider

Which task in your day leaves an outcome you can inspect outside the chat?
