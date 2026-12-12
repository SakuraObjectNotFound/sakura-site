---
title: "weaviate-client 4.21.0 · Configure.inverted_index adds the named parameter stopword_presets"
description: "Comparing the 4.20.5 and 4.21.0 Python distributions reveals a change to Configure.inverted_index. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-23", "source": "https://pypi.org/project/weaviate-client/4.21.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 weaviate-client 的 4.20.5 和 4.21.0 两份 Python 发行文件，Configure.inverted_index 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 4.20.5 with 4.21.0

Compare the signature of `weaviate.collections.classes.config.Configure.inverted_index` in 4.20.5 and 4.21.0. Start with the arguments your application passes by name.

- New named parameters · `stopword_presets`

## Inspect both wheels

The comparison uses `weaviate_client-4.20.5-py3-none-any.whl` and `weaviate_client-4.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weaviate_client-4.20.5-py3-none-any.whl" "weaviate.collections.classes.config.Configure.inverted_index"
python inspect_ai_wheel.py "weaviate_client-4.21.0-py3-none-any.whl" "weaviate.collections.classes.config.Configure.inverted_index"
```

[PyPI · 4.20.5 · 2026-04-09](https://pypi.org/project/weaviate-client/4.20.5/#files) · [PyPI · 4.21.0 · 2026-04-23](https://pypi.org/project/weaviate-client/4.21.0/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `stopword_presets` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `inverted_index` use when you omit `stopword_presets` in 4.21.0? Which observable result would you compare with 4.20.5?
