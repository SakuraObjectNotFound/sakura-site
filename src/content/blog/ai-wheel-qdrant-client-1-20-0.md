---
title: "qdrant-client 1.20.0 · QdrantClient.get_optimizations adds the named parameter with_"
description: "Comparing the 1.19.1 and 1.20.0 Python distributions reveals a change to QdrantClient.get_optimizations. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-22", "source": "https://pypi.org/project/qdrant-client/1.20.0/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 qdrant-client 的 1.19.1 和 1.20.0 两份 Python 发行文件，QdrantClient.get_optimizations 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `qdrant_client.qdrant_client.QdrantClient.get_optimizations` shows the following differences.

- New named parameters · `with_`

## How to check the evidence

The comparison uses `qdrant_client-1.19.1-py3-none-any.whl` and `qdrant_client-1.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "qdrant_client-1.19.1-py3-none-any.whl" "qdrant_client.qdrant_client.QdrantClient.get_optimizations"
python inspect_ai_wheel.py "qdrant_client-1.20.0-py3-none-any.whl" "qdrant_client.qdrant_client.QdrantClient.get_optimizations"
```

[PyPI · 1.19.1 · 2026-09-16](https://pypi.org/project/qdrant-client/1.19.1/#files) · [PyPI · 1.20.0 · 2026-10-22](https://pypi.org/project/qdrant-client/1.20.0/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `with_` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?
