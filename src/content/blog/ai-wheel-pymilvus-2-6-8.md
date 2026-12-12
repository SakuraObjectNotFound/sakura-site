---
title: "pymilvus 2.6.8 · search_result.apply_valid_data drops the named parameter start"
description: "Comparing the 2.6.7 and 2.6.8 Python distributions reveals a change to search_result.apply_valid_data. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/pymilvus/2.6.8/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 pymilvus 的 2.6.7 和 2.6.8 两份 Python 发行文件，search_result.apply_valid_data 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.6.7 with 2.6.8

Compare the signature of `pymilvus.client.search_result.apply_valid_data` in 2.6.7 and 2.6.8. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `start`, `end`
- Names formerly required in the definition · `start`, `end`

## Inspect both wheels

The comparison uses `pymilvus-2.6.7-py3-none-any.whl` and `pymilvus-2.6.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pymilvus-2.6.7-py3-none-any.whl" "pymilvus.client.search_result.apply_valid_data"
python inspect_ai_wheel.py "pymilvus-2.6.8-py3-none-any.whl" "pymilvus.client.search_result.apply_valid_data"
```

[PyPI · 2.6.7 · 2026-01-26](https://pypi.org/project/pymilvus/2.6.7/#files) · [PyPI · 2.6.8 · 2026-01-29](https://pypi.org/project/pymilvus/2.6.8/#files)

## A regression check for your project

Search your call sites for `start`. Trace one value through the wrapper down to `apply_valid_data`. Test the call with the same input on 2.6.7 and 2.6.8, and check where each version consumes that value.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `start` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `start` go when you replay a call to `apply_valid_data` against 2.6.8? Check the wrapper as well as the function signature.
