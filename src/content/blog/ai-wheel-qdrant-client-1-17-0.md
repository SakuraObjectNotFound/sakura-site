---
title: "qdrant-client 1.17.0 · rest_uploader.upload_batch adds the named parameter update_mode"
description: "Comparing the 1.16.2 and 1.17.0 Python distributions reveals a change to rest_uploader.upload_batch. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/qdrant-client/1.17.0/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 qdrant-client 的 1.16.2 和 1.17.0 两份 Python 发行文件，rest_uploader.upload_batch 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.16.2 with 1.17.0

Compare the signature of `qdrant_client.uploader.rest_uploader.upload_batch` in 1.16.2 and 1.17.0. Start with the arguments your application passes by name.

- New named parameters · `update_mode`

## Inspect both wheels

The comparison uses `qdrant_client-1.16.2-py3-none-any.whl` and `qdrant_client-1.17.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "qdrant_client-1.16.2-py3-none-any.whl" "qdrant_client.uploader.rest_uploader.upload_batch"
python inspect_ai_wheel.py "qdrant_client-1.17.0-py3-none-any.whl" "qdrant_client.uploader.rest_uploader.upload_batch"
```

[PyPI · 1.16.2 · 2025-12-12](https://pypi.org/project/qdrant-client/1.16.2/#files) · [PyPI · 1.17.0 · 2026-02-19](https://pypi.org/project/qdrant-client/1.17.0/#files)

## A regression check for your project

Take a working 1.16.2 call to `upload_batch` and repeat it on 1.17.0 with the same arguments. Then pass `update_mode` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.17.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `update_mode` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `upload_batch` use when you omit `update_mode` in 1.17.0? Which observable result would you compare with 1.16.2?
