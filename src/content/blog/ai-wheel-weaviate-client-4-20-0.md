---
title: "weaviate-client 4.20.0 · ConnectionAsync.connect adds the named parameter force"
description: "Comparing the 4.19.4 and 4.20.0 Python distributions reveals a change to ConnectionAsync.connect. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/weaviate-client/4.20.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 weaviate-client 的 4.19.4 和 4.20.0 两份 Python 发行文件，ConnectionAsync.connect 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 4.19.4 with 4.20.0

Compare the signature of `weaviate.connect.v4.ConnectionAsync.connect` in 4.19.4 and 4.20.0. Start with the arguments your application passes by name.

- New named parameters · `force`

## Inspect both wheels

The comparison uses `weaviate_client-4.19.4-py3-none-any.whl` and `weaviate_client-4.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weaviate_client-4.19.4-py3-none-any.whl" "weaviate.connect.v4.ConnectionAsync.connect"
python inspect_ai_wheel.py "weaviate_client-4.20.0-py3-none-any.whl" "weaviate.connect.v4.ConnectionAsync.connect"
```

[PyPI · 4.19.4 · 2026-02-18](https://pypi.org/project/weaviate-client/4.19.4/#files) · [PyPI · 4.20.0 · 2026-02-24](https://pypi.org/project/weaviate-client/4.20.0/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `force` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `connect` use when you omit `force` in 4.20.0? Which observable result would you compare with 4.19.4?
