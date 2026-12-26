---
title: "From embeddings to a cited answer in one RAG query"
description: "Use a returns handbook to see what embeddings, candidate counts and retrieval-augmented generation each control."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Glossary", "AI"]
draft: false
summaryZh: "拿一本退货手册看懂向量、候选数和检索增强生成各自能决定什么。"
ai: {"kind": "glossary"}
---

Page one promises seven-day returns. An appendix excludes customised goods. Ask about a personalised mug. Supply just page one, then both pages, then require a supporting sentence. For each run save the pages found, supplied and cited.

<span id="case-ai-glossary-what-is-an-embedding"></span>

## How does “send it back” find a returns policy?

“Can I send these shoes back?” The page that answers the customer’s question is called *Returns window for footwear*. An exact search for “send back” could miss it entirely.

### Try retrieving three passages

A text embedding represents a passage as a vector of numbers. Encode the query and the documents with compatible encoders, then rank the passages by distance or similarity.

| Passage | Sample shop policy | Human judgement |
|---|---|---|
| A | Standard footwear can be returned within seven days of delivery | Relevant once we know the delivery date |
| B | Separate terms apply to custom shoes | Check the product type |
| C | Edit the billing name on the order page | Unrelated to returns |

These are invented policies and human judgements. To see how your model ranks them, record the order it returns. Then change “these shoes” to “these custom shoes” and check where B appears.

### Similar wording can lead to different answers

Add an older copy of A that allows fourteen days. The two passages share almost every word. Their effective dates determine which one applies. Filter the candidates by the order date and the period each policy covers before passing a passage to the model. The support agent can then cite the right version.

[Sentence-BERT · 2019-08-27](https://arxiv.org/abs/1908.10084v1)

<span id="case-ai-glossary-retrieval-k"></span>

## What k counts in a retrieval result

Top-k selects the first k ranked candidates. Five chunks from one file can occupy all five places. Identify the unit being ranked before interpreting the score.

Suppose the first four hits are an old price list, current shipping rates, a company profile and a remote-area surcharge. To quote delivery to a remote address you need hits two and four. At k=2 you recover one of two relevant passages. At k=4 recall reaches two out of two, while precision is two out of four. Precision is one half at both cutoffs. That score alone hides the fact that the total cannot yet be calculated at k=2.

<span id="case-ai-glossary-rag-with-receipts"></span>

## How RAG connects an answer to a passage

Retrieval-augmented generation supplies retrieved material to the model for a particular answer. A valid notice number still needs a passage that supports the claim.

Use two fictional museum notices. The old one closes the museum on Mondays. Its replacement opens it on Monday mornings. Save the retrieved notice ID, version and sentence before asking about admission. If only the old notice appears, check whether its replacement was indexed, then inspect date filters and ranking. If retrieval finds the current notice but the answer is wrong, check whether the opening hours survived in the text actually sent to the model.

[Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401v1)

## Reflection

The fate of a custom mug may rest on the easiest page of the manual to leave in the printer. I would trace the appendix through indexing, ranking and the text finally sent to the assistant. Another “please” in the question is unlikely to bring the exception back.

## A question to consider

You ordered the mug the day before the returns policy changed. With both versions in hand, which line of fine print would you look for first?
