---
title: "What a token counts and why tokenisers can disagree"
description: "Tokenise “bookshelf” with two small vocabularies to see how identical text can yield different token counts."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "让两套假想词表分别处理 bookshelf，看看同一行文字为什么会产生不同的词元数。"
updatedDate: "2026-12-18"
---

A token is a unit produced by a tokenizer. It may be part of a word or include a preceding space. Use the intended model’s tokenizer to estimate a budget.

For a paper exercise, suppose vocabulary A splits bookshelf into book and shelf, while vocabulary B has an entry for bookshelf. A produces two tokens and B produces one. These are invented vocabularies for the exercise. To estimate an actual request, use the target tokeniser and account for the prompt, prior messages and tool definitions.

[Sennrich et al. · 2015-08-31](https://arxiv.org/abs/1508.07909v1)

[AI Glossary](/ai/glossary/)

## Reflections

I would put the tokeniser version and source string in the usage log. They make a change in token count traceable after a model switch.

## A question to consider

If a long tool description appears twice in a prompt, which request record would let you measure its actual cost?
