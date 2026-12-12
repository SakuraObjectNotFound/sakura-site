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
updatedDate: 2026-12-12
---

## Comparing 9.3.0 with 9.4.0

Compare the signature of `txtai.pipeline.data.tokenizer.Tokenizer.tokenize` in 9.3.0 and 9.4.0. Start with the arguments your application passes by name.

- New named parameters · `whitespace`, `regexp`

## Inspect both wheels

The comparison uses `txtai-9.3.0-py3-none-any.whl` and `txtai-9.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "txtai-9.3.0-py3-none-any.whl" "txtai.pipeline.data.tokenizer.Tokenizer.tokenize"
python inspect_ai_wheel.py "txtai-9.4.0-py3-none-any.whl" "txtai.pipeline.data.tokenizer.Tokenizer.tokenize"
```

[PyPI · 9.3.0 · 2025-12-23](https://pypi.org/project/txtai/9.3.0/#files) · [PyPI · 9.4.0 · 2026-01-21](https://pypi.org/project/txtai/9.4.0/#files)

## A regression check for your project

Take a working 9.3.0 call to `tokenize` and repeat it on 9.4.0 with the same arguments. Then pass `whitespace` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 9.4.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `whitespace` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `tokenize` use when you omit `whitespace` in 9.4.0? Which observable result would you compare with 9.3.0?
