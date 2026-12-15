---
title: "What belongs in an agent skill"
description: "Pack an Agent Skill for its first day on the job. Which instructions, references and helper files will it need when the task arrives?"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "给助手写份能用的交接说明。把 Agent Skill 里的步骤、参考材料和辅助文件摆开，看看哪些该随任务一起出现。"
---

## Worked example

For a monthly report, specify when the skill applies, which fields it reads and which table it produces. Include a checked miniature example. Try “summarise April tickets” as a matching request and “what is a ticket?” as a boundary case. Change the example figures to make sure the procedure handles fresh input.

[Anthropic · Agent Skills · 2025-10-16](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)

[AI Glossary](/ai/glossary/)

## Reflections

I would keep the easily forgotten business convention in the skill and supply the changing monthly figures at run time. The owner then has one convention to maintain.

## A question to consider

Which regression example would expose a skill that still emits the old column headings after a template revision?
