---
title: "How retrieval-augmented generation can cite an obsolete policy"
description: "Inspect retrieval and answering separately. Two versions of one short policy are enough to locate an error."
pubDate: 2026-09-24
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "history"}
tags: ["AI Guide", "AI foundations"]
featured: false
draft: false
summaryZh: "把查资料与写回答拆开各看一次。两份只有一个条款不同的文件，就能演示错误是在哪一步发生的。"
---

Archive date 2026-09-24. First published here on 2026-12-12.

## Prepare the exercise

Prepare two notes: “R1, January: sample loans last seven days” and “R2, September: sample loans last three days and replace the January rule”. Retrieval-augmented generation uses external material during generation. Manually supplying retrieved passages stands in for retrieval here, so the exercise needs no vector database.

## Try it

> Answer “How many days may I borrow a sample in September?” using only the supplied material. Give the duration, document ID and applicable date. If September coverage is uncertain, request further evidence. Supply R1 alone on the first run and both notes on the second.

## Check the result

The first answer should qualify the January-only evidence. The second should say three days from R2. If a live system still says seven, inspect whether R2 reached the generation context. Its absence points towards retrieval or indexing. Its presence directs attention to the version-selection instruction and answer.

## Sources

- [Lewis et al. · Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401)
- [More guides on this topic](/ai/guides/#history)

## Reflections

Saving the retrieved IDs gives a wrong answer a traceable history. The final sentence alone can send a maintainer to the wrong component.

## A question to consider

Which metadata should travel with every fragment of a versioned policy?
