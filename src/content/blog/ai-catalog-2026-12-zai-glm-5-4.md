---
title: "glm-5.4 on zai: the output rate record"
description: "Line up the zeroes to price a single call. Price 8,192 input and 1,000 output tokens for glm-5.4 on zai using the 2026-12-02 Models.dev snapshot. Base text cost comes to about USD 0.0158688."
pubDate: 2026-12-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-02", "source": "https://github.com/anomalyco/models.dev/blob/28290e82a84584aef70965222c1e103e597d698f/providers/zai/models/glm-5.4.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "zai"]
featured: false
draft: false
summaryZh: "把长串的零排整齐，就知道一次调用值多少。2026-12-02 的 Models.dev 给 zai 上的 glm-5.4 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0158688 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `glm-5.4` on zai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.4 |
| output rate (USD per million tokens) | 4.4 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-12-02](https://github.com/anomalyco/models.dev/blob/28290e82a84584aef70965222c1e103e597d698f/providers/zai/models/glm-5.4.toml) · [Git](https://github.com/anomalyco/models.dev/commit/28290e82a84584aef70965222c1e103e597d698f) · [Model TOML](https://github.com/anomalyco/models.dev/blob/28290e82a84584aef70965222c1e103e597d698f/models/zhipuai/glm-5.4.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0158688**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.4 ÷ 1,000,000 = 0.0114688` |
| Output | `1,000 × 4.4 ÷ 1,000,000 = 0.0044` |

[This month in AI](/ai/month/2026-12/)

## Reflections

At the recorded rates for `zai / glm-5.4`, 100 original requests cost USD 1.58688. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.114784. That is USD 0.472096 less.

## A question to consider

For 110 calls to `zai / glm-5.4` with 4,096 input tokens each and a budget of USD 1.58688, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
