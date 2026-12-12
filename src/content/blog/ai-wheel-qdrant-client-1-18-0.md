---
title: "qdrant-client 1.18.0 · SyncServiceApi.metrics adds the named parameter per_collection"
description: "Comparing the 1.17.1 and 1.18.0 Python distributions reveals a change to SyncServiceApi.metrics. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-11", "source": "https://pypi.org/project/qdrant-client/1.18.0/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 qdrant-client 的 1.17.1 和 1.18.0 两份 Python 发行文件，SyncServiceApi.metrics 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `qdrant_client.http.api.service_api.SyncServiceApi.metrics` shows the following differences.

- New named parameters · `per_collection`

## How to check the evidence

The comparison uses `qdrant_client-1.17.1-py3-none-any.whl` and `qdrant_client-1.18.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "qdrant_client-1.17.1-py3-none-any.whl" "qdrant_client.http.api.service_api.SyncServiceApi.metrics"
python inspect_ai_wheel.py "qdrant_client-1.18.0-py3-none-any.whl" "qdrant_client.http.api.service_api.SyncServiceApi.metrics"
```

[PyPI · 1.17.1 · 2026-03-13](https://pypi.org/project/qdrant-client/1.17.1/#files) · [PyPI · 1.18.0 · 2026-05-11](https://pypi.org/project/qdrant-client/1.18.0/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `per_collection` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?
