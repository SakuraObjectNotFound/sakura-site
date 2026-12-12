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

```shell
python inspect_ai_wheel.py "pymilvus-2.6.17-py3-none-any.whl" "pymilvus.milvus_client.milvus_client.MilvusClient.search"
python inspect_ai_wheel.py "pymilvus-3.0.1-py3-none-any.whl" "pymilvus.milvus_client.milvus_client.MilvusClient.search"
```

[PyPI · 2.6.17 · 2026-07-17](https://pypi.org/project/pymilvus/2.6.17/#files) · [PyPI · 3.0.1 · 2026-07-29](https://pypi.org/project/pymilvus/3.0.1/#files)

## A regression check for your project

Take a working 2.6.17 call to `search` and repeat it on 3.0.1 with the same arguments. Then pass `function_chains` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.0.1.

[This month in AI](/ai/month/2026-07/)

## Reflections

`pymilvus.milvus_client.milvus_client.MilvusClient.search` gained `function_chains` with a default in 3.0.1. I would first replay the call used in 2.6.17, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `pymilvus.milvus_client.milvus_client.MilvusClient.search`? What test would tell you whether it still controls `function_chains` after the move from 2.6.17 to 3.0.1?
