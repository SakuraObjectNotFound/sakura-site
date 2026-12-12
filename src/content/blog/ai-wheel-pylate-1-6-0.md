---
title: "pylate 1.6.0 · ColBERT.encode adds the named parameter output_value"
description: "Comparing the 1.5.1 and 1.6.0 Python distributions reveals a change to ColBERT.encode. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-11", "source": "https://pypi.org/project/pylate/1.6.0/#files", "publisher": "pylate · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 pylate 的 1.5.1 和 1.6.0 两份 Python 发行文件，ColBERT.encode 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.5.1 with 1.6.0

Compare the signature of `pylate.models.colbert.ColBERT.encode` in 1.5.1 and 1.6.0. Start with the arguments your application passes by name.

- New named parameters · `output_value`

## Inspect both wheels

The comparison uses `pylate-1.5.1-py3-none-any.whl` and `pylate-1.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pylate-1.5.1-py3-none-any.whl" "pylate.models.colbert.ColBERT.encode"
python inspect_ai_wheel.py "pylate-1.6.0-py3-none-any.whl" "pylate.models.colbert.ColBERT.encode"
```

[PyPI · 1.5.1 · 2026-06-08](https://pypi.org/project/pylate/1.5.1/#files) · [PyPI · 1.6.0 · 2026-06-11](https://pypi.org/project/pylate/1.6.0/#files)

## A regression check for your project

Take a working 1.5.1 call to `encode` and repeat it on 1.6.0 with the same arguments. Then pass `output_value` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.6.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `output_value` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `encode` use when you omit `output_value` in 1.6.0? Which observable result would you compare with 1.5.1?
