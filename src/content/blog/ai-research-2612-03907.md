---
title: "How Recurloop reuses computation across layers and tokens"
description: "Recurloop studies shared computation within a token and state passed on to subsequent positions. Parameter count alone leaves the amount of inference work unspecified."
pubDate: 2026-12-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-02", "source": "https://arxiv.org/abs/2612.03907v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: 2026-12-12
draft: false
summaryZh: "Recurloop 研究两种权重复用方向：在处理一个 token 时重复经过共享层，以及把状态传到后续位置。参数量之外，比较时还需要写出推理做了多少计算。"
---

## Count how often the same weights are used

Consider a toy example with 100 generated tokens and two calls to a shared layer at each position. That makes 200 layer calls. Four passes per position bring the count to 400 with the same set of weights.

These counts describe calls alone. In a timing test, fix the input and output lengths and measure time to the first token separately from subsequent generation. That split shows where the extra work lands.

### Research paper

[Recurloop Transformer: Superposition Across Depth and Tokens · arXiv v1 · 2026-12-02](https://arxiv.org/abs/2612.03907v1)

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record parameter count, computation steps per position and time to generate a fixed-length passage in separate columns. Each number helps interpret the others.

## A question to consider

Which measurement would you report separately for short completions and long continuations?
