---
title: "pylate 1.4.0 · ColBERT.tokenize adds the named parameter task"
description: "Comparing the 1.3.4 and 1.4.0 Python distributions reveals a change to ColBERT.tokenize. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-25", "source": "https://pypi.org/project/pylate/1.4.0/#files", "publisher": "pylate · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 pylate 的 1.3.4 和 1.4.0 两份 Python 发行文件，ColBERT.tokenize 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.3.4 with 1.4.0

Compare the signature of `pylate.models.colbert.ColBERT.tokenize` in 1.3.4 and 1.4.0. Start with the arguments your application passes by name.

- New named parameters · `task`

## Inspect both wheels

The comparison uses `pylate-1.3.4-py3-none-any.whl` and `pylate-1.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pylate-1.3.4-py3-none-any.whl" "pylate.models.colbert.ColBERT.tokenize"
python inspect_ai_wheel.py "pylate-1.4.0-py3-none-any.whl" "pylate.models.colbert.ColBERT.tokenize"
```

[PyPI · 1.3.4 · 2025-10-16](https://pypi.org/project/pylate/1.3.4/#files) · [PyPI · 1.4.0 · 2026-02-25](https://pypi.org/project/pylate/1.4.0/#files)

## A regression check for your project

Take a working 1.3.4 call to `tokenize` and repeat it on 1.4.0 with the same arguments. Then pass `task` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.4.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `task` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `tokenize` use when you omit `task` in 1.4.0? Which observable result would you compare with 1.3.4?
