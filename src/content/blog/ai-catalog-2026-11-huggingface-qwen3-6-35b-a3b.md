---
title: "Qwen/Qwen3.6-35B-A3B on huggingface: the input rate record"
description: "The 2026-11-30 catalog entry for Qwen/Qwen3.6-35B-A3B records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.001790888."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://github.com/anomalyco/models.dev/blob/c271f495083ed820f92b98fc24c7bd85aca661ba/providers/huggingface/models/Qwen/Qwen3.6-35B-A3B.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "2026-11-30 的 Models.dev 记录列出了 Qwen/Qwen3.6-35B-A3B 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.001790888 美元。"
---

## Read the versioned record

This entry concerns model ID `Qwen/Qwen3.6-35B-A3B` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.1 | 0.114 |
| output rate (USD per million tokens) | 0.89 | 0.857 |
| context limit (tokens) | 262144 | 262144 |
| output limit (tokens) | 65536 | 65536 |

[Models.dev · 2026-11-30](https://github.com/anomalyco/models.dev/blob/c271f495083ed820f92b98fc24c7bd85aca661ba/providers/huggingface/models/Qwen/Qwen3.6-35B-A3B.toml) · [Git](https://github.com/anomalyco/models.dev/commit/c271f495083ed820f92b98fc24c7bd85aca661ba) · [Model TOML](https://github.com/anomalyco/models.dev/blob/c271f495083ed820f92b98fc24c7bd85aca661ba/models/alibaba/qwen3.6-35b-a3b.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.001790888.Applying the previous rates to the same traffic gives USD 0.0017092.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-11/)

## Reflections

Another 1,000 tokens of output add USD 0.000857 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
