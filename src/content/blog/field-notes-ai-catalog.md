---
title: "What does halving a prompt save over a month?"
description: "Use one historical price list to separate the effects of a shorter prompt and an extra retry."
pubDate: "2026-12-12"
updatedDate: "2026-12-26"
tags: ["AI Engineering", "Model Catalog", "Evaluation"]
draft: false
featured: false
ai: {"kind": "guide", "topic": "work"}
summaryZh: "对照同一份历史价目表，分别计算缩短提示词和一次额外重试对账单的影响。"
---

Suppose a summarisation job processes 10,000 documents each month. Use this [qvq-max catalogue snapshot from 17 February 2026](/labs/ai-catalog/?case=ai-catalog-2026-02-alibaba-qvq-max) as a worked example. One million input tokens cost $1.20 and one million output tokens cost $4.80 in the snapshot. The example covers uncached text. Use your contract rates for a real budget.

## Three runs on paper

| Plan | Input per document | Output per document | Cost for 10,000 documents (USD) |
|---|---:|---:|---:|
| Original | 8,192 | 1,000 | 146.304 |
| Half the input | 4,096 | 1,000 | 97.152 |
| Half the output | 8,192 | 500 | 122.304 |

Check the first row. Each original request costs (8,192 × 1.2 + 1,000 × 4.8) ÷ 1,000,000 = $0.0146304. Ten thousand cost $146.304.

Row two cuts the entire input from 8,192 tokens to 4,096. Each saves 4,096 × 1.2 ÷ 1,000,000 = $0.0049152, or $49.152 a month. Suppose you shorten only a 200-token instruction to 100 tokens and leave the document intact. That saves 100 tokens per request, or $1.20 across ten thousand documents at these rates.

## Put the retries back in

Suppose one short request in ten misses an important date and needs a second pass with the original prompt. Those 1,000 full calls cost $14.6304. The new total is $111.7824, a saving of $34.5216 before human review time.

Choose some summaries with known answers and check the dates, amounts and responsible people individually. If the missing dates came from a section you cut, restore that section and look for repeated boilerplate elsewhere.

[Models.dev · qvq-max · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/alibaba/models/qvq-max.toml)

## How many retries can the savings pay for?

The saving per document is $0.0049152 and a full retry costs $0.0146304. Dividing gives about 33.5958%. Multiply by 10,000 before rounding down. Rounding the percentage to 33.60% first would allow one retry too many. For 10,000 documents there is room for 3,359 full retries. The 3,360th takes the model bill past the original budget.

Before switching models, open [two snapshots from the same day](/labs/ai-catalog/?case=ai-catalog-2026-02-alibaba-qvq-max&with=ai-catalog-2026-02-alibaba-qwen-max#inspect). Hold input, output and request count fixed while comparing rates. Then replay a batch of real documents and count how many summaries each model sends back for human editing.

## Reflections

Retry number 3,360 puts me $0.006144 over budget. Back I go to check the arithmetic, all for a fraction of a cent. I was feeling generous when I rounded up that percentage. Send one summary back twice and I get two extra charges and still only one summary to hand over.

## A question to consider

Halving the input saves $49.152 on 10,000 documents a month. Each full retry costs $0.0146304 for the model plus $0.05 for a human check. How many retries fit in the original budget?
