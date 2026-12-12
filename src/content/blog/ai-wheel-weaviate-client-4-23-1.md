---
title: "weaviate-client 4.23.1 · GenerativeConfig.cohere adds the named parameter frequency_penalty"
description: "Comparing the 4.23.0 and 4.23.1 Python distributions reveals a change to GenerativeConfig.cohere. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-07", "source": "https://pypi.org/project/weaviate-client/4.23.1/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 weaviate-client 的 4.23.0 和 4.23.1 两份 Python 发行文件，GenerativeConfig.cohere 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 4.23.0 with 4.23.1

Compare the signature of `weaviate.collections.classes.generative.GenerativeConfig.cohere` in 4.23.0 and 4.23.1. Start with the arguments your application passes by name.

- New named parameters · `frequency_penalty`

## Inspect both wheels

The comparison uses `weaviate_client-4.23.0-py3-none-any.whl` and `weaviate_client-4.23.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weaviate_client-4.23.0-py3-none-any.whl" "weaviate.collections.classes.generative.GenerativeConfig.cohere"
python inspect_ai_wheel.py "weaviate_client-4.23.1-py3-none-any.whl" "weaviate.collections.classes.generative.GenerativeConfig.cohere"
```

[PyPI · 4.23.0 · 2026-08-13](https://pypi.org/project/weaviate-client/4.23.0/#files) · [PyPI · 4.23.1 · 2026-09-07](https://pypi.org/project/weaviate-client/4.23.1/#files)

## A regression check for your project

Take a working 4.23.0 call to `cohere` and repeat it on 4.23.1 with the same arguments. Then pass `frequency_penalty` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.23.1.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `frequency_penalty` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `cohere` use when you omit `frequency_penalty` in 4.23.1? Which observable result would you compare with 4.23.0?
