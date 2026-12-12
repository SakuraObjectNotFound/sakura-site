---
title: "Testing hybrid retrieval with a product identifier"
description: "LangChain4j 1.11.0 added hybrid search to the Elasticsearch integration on February 4. A query combining a model number with a fault description gives the lexical and semantic paths different work to do."
pubDate: 2026-02-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-04", "source": "https://github.com/langchain4j/langchain4j/releases/tag/1.11.0", "publisher": "langchain4j"}
tags: ["AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "2 月 4 日的 LangChain4j 1.11.0 在 Elasticsearch 集成中加入了混合检索。型号与故障描述混在一个问句时，词项和语义两条检索路径各有可观察的贡献。"
---

Archive date 2026-02-05. First published on 2026-12-12.

## What changed in this release
LangChain4j 1.11.0 added hybrid search to the Elasticsearch integration on February 4. A query combining a model number with a fault description gives the lexical and semantic paths different work to do.

## A check for your own project
Prepare three service notes. One names the exact model, one paraphrases the symptom and one covers a similar model. Run the identifier, symptom and combined query separately. Record candidates from each path, merged ranks and document IDs.

This is a proposed acceptance exercise. Record the result on the model, dependencies and device you deploy.

## Sources and further reading
- [2026-02-04 · langchain4j 1.11.0](https://github.com/langchain4j/langchain4j/releases/tag/1.11.0)
- [A tokenizer regression check for Transformers 5](/blog/ai-release-transformers-v5-0-0/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
I would count a wrong model at rank one as a separate failure even when the symptom matches. The reader has a particular device in hand.

## A question to consider
Which retrieval path should recover an obsolete model alias?
