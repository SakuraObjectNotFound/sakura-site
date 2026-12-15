---
title: "What a token counts and why tokenisers can disagree"
description: "Even the punctuation wants a share. Give one sentence to different tokenizers and watch words, fragments and symbols split the bill."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "标点也来分一杯羹。同一句话换个编码器，看看词、半个词和符号怎么凑成不同的 token 数。"
---

## Worked example

For a paper exercise, suppose vocabulary A splits bookshelf into book and shelf, while vocabulary B has an entry for bookshelf. A produces two tokens and B produces one. These are invented vocabularies for the exercise. To estimate an actual request, use the target tokeniser and account for the prompt, prior messages and tool definitions.

[Sennrich et al. · 2015-08-31](https://arxiv.org/abs/1508.07909v1)

[AI Glossary](/ai/glossary/)

## Reflections

I would put the tokeniser version and source string in the usage log. They make a change in token count traceable after a model switch.

## A question to consider

If a long tool description appears twice in a prompt, which request record would let you measure its actual cost?
