---
title: "What belongs in an agent skill"
description: "Write a skill for a monthly report and test its trigger with an unrelated request."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "用一份月报试写技能说明，再用一个无关请求检查助手能否判断何时该用它。"
updatedDate: "2026-12-18"
---

An agent skill packages instructions for a recurring task. Its SKILL.md file describes when and how to use it. Examples and scripts can travel alongside it.

For a monthly report, specify when the skill applies, which fields it reads and which table it produces. Include a checked miniature example. Try “summarise April tickets” as a matching request and “what is a ticket?” as a boundary case. Change the example figures to make sure the procedure handles fresh input.

[Anthropic · Agent Skills · 2025-10-16](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)

[AI Glossary](/ai/glossary/)

## Reflections

I would keep the easily forgotten business convention in the skill and supply the changing monthly figures at run time. The owner then has one convention to maintain.

## A question to consider

Which regression example would expose a skill that still emits the old column headings after a template revision?
