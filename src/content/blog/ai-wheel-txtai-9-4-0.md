---
title: "txtai 9.4.0 · Tokenizer.tokenize adds the named parameter whitespace"
description: "Comparing the 9.3.0 and 9.4.0 Python distributions reveals a change to Tokenizer.tokenize. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-21", "source": "https://pypi.org/project/txtai/9.4.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 txtai 的 9.3.0 和 9.4.0 两份 Python 发行文件，Tokenizer.tokenize 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `txtai.pipeline.data.tokenizer.Tokenizer.tokenize` shows the following differences.

- New named parameters · `whitespace`, `regexp`

## How to check the evidence

The comparison uses `txtai-9.3.0-py3-none-any.whl` and `txtai-9.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "txtai-9.3.0-py3-none-any.whl" "txtai.pipeline.data.tokenizer.Tokenizer.tokenize"
python inspect_ai_wheel.py "txtai-9.4.0-py3-none-any.whl" "txtai.pipeline.data.tokenizer.Tokenizer.tokenize"
```

[PyPI · 9.3.0 · 2025-12-23](https://pypi.org/project/txtai/9.3.0/#files) · [PyPI · 9.4.0 · 2026-01-21](https://pypi.org/project/txtai/9.4.0/#files)

## A regression exercise for the application

Keep an empty input, an accented character and trailing whitespace as separate cases. Compare lengths and values after a round trip.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `whitespace` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which fixture could look unchanged on screen while differing in a character-by-character comparison?
