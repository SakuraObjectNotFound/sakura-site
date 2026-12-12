---
title: "pymilvus 3.0.1 · MilvusClient.search adds the named parameter function_chains"
description: "Comparing the 2.6.17 and 3.0.1 Python distributions reveals a change to MilvusClient.search. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-29", "source": "https://pypi.org/project/pymilvus/3.0.1/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 pymilvus 的 2.6.17 和 3.0.1 两份 Python 发行文件，MilvusClient.search 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.6.17 with 3.0.1

Compare the signature of `pymilvus.milvus_client.milvus_client.MilvusClient.search` in 2.6.17 and 3.0.1. Start with the arguments your application passes by name.

- New named parameters · `function_chains`, `search_aggregation`

## Inspect both wheels

The comparison uses `pymilvus-2.6.17-py3-none-any.whl` and `pymilvus-3.0.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pymilvus-2.6.17-py3-none-any.whl" "pymilvus.milvus_client.milvus_client.MilvusClient.search"
python inspect_ai_wheel.py "pymilvus-3.0.1-py3-none-any.whl" "pymilvus.milvus_client.milvus_client.MilvusClient.search"
```

[PyPI · 2.6.17 · 2026-07-17](https://pypi.org/project/pymilvus/2.6.17/#files) · [PyPI · 3.0.1 · 2026-07-29](https://pypi.org/project/pymilvus/3.0.1/#files)

## A regression check for your project

Take a working 2.6.17 call to `search` and repeat it on 3.0.1 with the same arguments. Then pass `function_chains` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.0.1.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `function_chains` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `search` use when you omit `function_chains` in 3.0.1? Which observable result would you compare with 2.6.17?
