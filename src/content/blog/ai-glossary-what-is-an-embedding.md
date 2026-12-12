---
title: "How does “send it back” find a returns policy?"
description: "Try a search across three shop policies to see how embeddings help match a customer’s words to a policy and where eligibility checks come in."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
updatedDate: 2026-12-12
draft: false
summaryZh: "用三条店铺问答理解文本嵌入。看看向量相似度能帮你找到什么，又有哪些条件需要业务系统核对。"
---

“Can I send these shoes back?” The page that answers the customer’s question is called *Returns window for footwear*. An exact search for “send back” could miss it entirely.

## Try retrieving three passages

A text embedding represents a passage as a vector of numbers. Encode the query and the documents with compatible encoders, then rank the passages by distance or similarity.

| Passage | Sample shop policy | Human judgement |
|---|---|---|
| A | Standard footwear can be returned within seven days of delivery | Relevant once we know the delivery date |
| B | Separate terms apply to custom shoes | Check the product type |
| C | Edit the billing name on the order page | Unrelated to returns |

These are invented policies and human judgements. To see how your model ranks them, record the order it returns. Then change “these shoes” to “these custom shoes” and check where B appears.

## Similar wording can lead to different answers

Add an older copy of A that allows fourteen days. The two passages share almost every word. Their effective dates determine which one applies. Filter the candidates by the order date and the period each policy covers before passing a passage to the model. The support agent can then cite the right version.

[Sentence-BERT · 2019-08-27](https://arxiv.org/abs/1908.10084v1) · [AI Glossary](/ai/glossary/)

## Reflections

I like testing retrieval with the words “send it back.” That’s what I’d type standing at a parcel locker. A test set built entirely from help-centre headings tells me very little about the language customers use.

## A question to consider

The customer says “these shoes” and the order contains two pairs. What would you ask first?
