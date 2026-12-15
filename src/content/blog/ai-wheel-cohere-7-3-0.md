---
title: "cohere 7.3.0 · V2Client.rerank adds the named parameter relevant_spans"
description: "Start this round of spot the difference inside the parentheses. Compare V2Client.rerank in cohere 7.2.0 and 7.3.0. The newer signature names relevant_spans explicitly."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/cohere/7.3.0/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "这次找不同，从括号里开始。从 cohere 7.2.0 升到 7.3.0，relevant_spans 出现在 V2Client.rerank 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 7.2.0 with 7.3.0

Compare the signature of `cohere.v2.client.V2Client.rerank` in 7.2.0 and 7.3.0. Start with the arguments your application passes by name.

- New named parameters · `relevant_spans`

## Inspect both wheels

The comparison uses `cohere-7.2.0-py3-none-any.whl` and `cohere-7.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "cohere-7.2.0-py3-none-any.whl" "cohere.v2.client.V2Client.rerank"
python inspect_ai_wheel.py "cohere-7.3.0-py3-none-any.whl" "cohere.v2.client.V2Client.rerank"
```

[PyPI · 7.2.0 · 2026-09-28](https://pypi.org/project/cohere/7.2.0/#files) · [PyPI · 7.3.0 · 2026-10-21](https://pypi.org/project/cohere/7.3.0/#files)

## A regression check for your project

Take a working 7.2.0 call to `rerank` and repeat it on 7.3.0 with the same arguments. Then pass `relevant_spans` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 7.3.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`cohere.v2.client.V2Client.rerank` gained `relevant_spans` with a default in 7.3.0. I would first replay the call used in 7.2.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `rerank` use when you omit `relevant_spans` in 7.3.0? Which observable result would you compare with 7.2.0?
