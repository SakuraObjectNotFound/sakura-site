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
updatedDate: 2026-12-12
---

## Comparing 1.17.1 with 1.18.0

Compare the signature of `qdrant_client.http.api.service_api.SyncServiceApi.metrics` in 1.17.1 and 1.18.0. Start with the arguments your application passes by name.

- New named parameters · `per_collection`

## Inspect both wheels

The comparison uses `qdrant_client-1.17.1-py3-none-any.whl` and `qdrant_client-1.18.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "qdrant_client-1.17.1-py3-none-any.whl" "qdrant_client.http.api.service_api.SyncServiceApi.metrics"
python inspect_ai_wheel.py "qdrant_client-1.18.0-py3-none-any.whl" "qdrant_client.http.api.service_api.SyncServiceApi.metrics"
```

[PyPI · 1.17.1 · 2026-03-13](https://pypi.org/project/qdrant-client/1.17.1/#files) · [PyPI · 1.18.0 · 2026-05-11](https://pypi.org/project/qdrant-client/1.18.0/#files)

## A regression check for your project

Take a working 1.17.1 call to `metrics` and repeat it on 1.18.0 with the same arguments. Then pass `per_collection` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.18.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `per_collection` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `metrics` use when you omit `per_collection` in 1.18.0? Which observable result would you compare with 1.17.1?
