---
title: "What belongs in an agent skill"
description: "An agent skill can package instructions, references and supporting files for a recognisable task."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "Skill 可以把完成某项任务需要的说明、参考资料和辅助文件放在一起，供助手在匹配任务时使用。"
---

## Worked example

For a monthly report, specify when the skill applies, which fields it reads and which table it produces. Include a checked miniature example. Try “summarise April tickets” as a matching request and “what is a ticket?” as a boundary case. Change the example figures to make sure the procedure handles fresh input.

[Anthropic · Agent Skills · 2025-10-16](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)

[AI Glossary](/ai/glossary/)

## Reflections

I would keep the easily forgotten business convention in the skill and supply the changing monthly figures at run time. The owner then has one convention to maintain.

## A question to consider

Which regression example would expose a skill that still emits the old column headings after a template revision?
