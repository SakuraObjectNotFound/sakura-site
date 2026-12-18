---
title: "Pairing batch chat results with their requests"
description: "Give batch requests stable IDs and match reordered responses and an individual failure back to their inputs."
pubDate: 2026-08-15
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "给批量请求加上稳定编号，模拟乱序响应和单项失败，检查结果是否回到了对应样本。"
---

LangChain4j 1.19.0 introduced AnthropicBatchChatModel. In a batch of three classification jobs, even a failed result needs to find its way back to the right source text. [langchain4j/langchain4j 1.19.0 · 2026-08-14](https://github.com/langchain4j/langchain4j/releases/tag/1.19.0)

## Shuffle a batch with one failed item

Give three passages stable local identifiers and keep their mapping to the submitted texts. Feed a test response to the consumer in the order third, first, second, with an error on the second item. Join by identifier and check all three positions. The first and third should have labels, the second an error. Try a separate fixture with the second result missing. It should still be visible as an outstanding item.

## Reflections

Mixed outcomes expose more of the display logic than three successes. A misplaced label often reads perfectly well on the wrong row.

## A question to consider

Which original identifiers should a retry task receive after a partially successful batch?
