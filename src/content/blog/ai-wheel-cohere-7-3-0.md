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
---

## What changed in the distributions

The definition of `cohere.v2.client.V2Client.rerank` shows the following differences.

- New named parameters · `relevant_spans`

## How to check the evidence

The comparison uses `cohere-7.2.0-py3-none-any.whl` and `cohere-7.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "cohere-7.2.0-py3-none-any.whl" "cohere.v2.client.V2Client.rerank"
python inspect_ai_wheel.py "cohere-7.3.0-py3-none-any.whl" "cohere.v2.client.V2Client.rerank"
```

[PyPI · 7.2.0 · 2026-09-28](https://pypi.org/project/cohere/7.2.0/#files) · [PyPI · 7.3.0 · 2026-10-21](https://pypi.org/project/cohere/7.3.0/#files)

## A regression exercise for the application

Query a three-passage collection with two paraphrases and keep the returned IDs in order.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `relevant_spans` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If both queries find the same material, which aspect of the result might still change?
