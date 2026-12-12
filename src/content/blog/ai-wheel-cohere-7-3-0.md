---
title: "cohere 7.3.0 · V2Client.rerank adds the named parameter relevant_spans"
description: "Comparing the 7.2.0 and 7.3.0 Python distributions reveals a change to V2Client.rerank. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/cohere/7.3.0/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 cohere 的 7.2.0 和 7.3.0 两份 Python 发行文件，V2Client.rerank 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 7.2.0 with 7.3.0

Compare the signature of `cohere.v2.client.V2Client.rerank` in 7.2.0 and 7.3.0. Start with the arguments your application passes by name.

- New named parameters · `relevant_spans`

## Inspect both wheels

The comparison uses `cohere-7.2.0-py3-none-any.whl` and `cohere-7.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "cohere-7.2.0-py3-none-any.whl" "cohere.v2.client.V2Client.rerank"
python inspect_ai_wheel.py "cohere-7.3.0-py3-none-any.whl" "cohere.v2.client.V2Client.rerank"
```

[PyPI · 7.2.0 · 2026-09-28](https://pypi.org/project/cohere/7.2.0/#files) · [PyPI · 7.3.0 · 2026-10-21](https://pypi.org/project/cohere/7.3.0/#files)

## A regression check for your project

Take a working 7.2.0 call to `rerank` and repeat it on 7.3.0 with the same arguments. Then pass `relevant_spans` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 7.3.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `relevant_spans` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `rerank` use when you omit `relevant_spans` in 7.3.0? Which observable result would you compare with 7.2.0?
