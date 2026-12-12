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
---

## What changed in the distributions

The definition of `pylate.models.colbert.ColBERT.encode` shows the following differences.

- New named parameters · `output_value`

## How to check the evidence

The comparison uses `pylate-1.5.1-py3-none-any.whl` and `pylate-1.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pylate-1.5.1-py3-none-any.whl" "pylate.models.colbert.ColBERT.encode"
python inspect_ai_wheel.py "pylate-1.6.0-py3-none-any.whl" "pylate.models.colbert.ColBERT.encode"
```

[PyPI · 1.5.1 · 2026-06-08](https://pypi.org/project/pylate/1.5.1/#files) · [PyPI · 1.6.0 · 2026-06-11](https://pypi.org/project/pylate/1.6.0/#files)

## A regression exercise for the application

Keep an empty input, an accented character and trailing whitespace as separate cases. Compare lengths and values after a round trip.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `output_value` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which fixture could look unchanged on screen while differing in a character-by-character comparison?
