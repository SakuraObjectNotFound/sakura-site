---
title: "A context window has both a size and a reading order"
description: "Move one decision among six meeting excerpts and check whether the model can still locate it."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "改变一条决定在六段会议纪要中的位置，比较模型能否准确找回它。"
updatedDate: "2026-12-18"
---

The context window limits how many tokens a model can process at once. A document can fit while a decision buried in its middle goes unnoticed.

Prepare six similar-length meeting notes. Move the only sentence giving Thursday as the pilot deadline to the start, middle and end. Ask the same deadline question and keep the other text and scoring rule fixed. Record correct answers for each position. The paper studies position effects; these three trials investigate your own document.

[Lost in the Middle · 2023-07-06](https://arxiv.org/abs/2307.03172v1)

[AI Glossary](/ai/glossary/)

## Reflections

I would keep the ordering for each run. When two answers are wrong in the same way, their input order helps me choose a follow-up test.

## A question to consider

What would change about this experiment if the date appeared at both the start and the midpoint?
