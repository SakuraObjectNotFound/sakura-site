---
title: "What a token counts and why tokenisers can disagree"
description: "A model receives an encoded sequence. A token can represent part of a word, punctuation or another fragment. The count depends on the tokeniser used for that model."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "模型接收的是编码后的序列。一个 token 可以对应词的一部分、标点或其他片段；同一段文字的计数取决于具体的分词器。"
---

## Worked example

For a paper exercise, suppose vocabulary A splits bookshelf into book and shelf, while vocabulary B has an entry for bookshelf. A produces two tokens and B produces one. These are invented vocabularies for the exercise. To estimate an actual request, use the target tokeniser and account for the prompt, prior messages and tool definitions.

[Sennrich et al. · 2015-08-31](https://arxiv.org/abs/1508.07909v1)

[AI Glossary](/ai/glossary/)

## Reflections

I would put the tokeniser version and source string in the usage log. They make a change in token count traceable after a model switch.

## A question to consider

If a long tool description appears twice in a prompt, which request record would let you measure its actual cost?
