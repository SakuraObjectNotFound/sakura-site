---
title: "sentence-transformers 6.2.0 · CrossEncoder.rank drops the named parameter apply_softmax"
description: "Comparing the 6.1.0 and 6.2.0 Python distributions reveals a change to CrossEncoder.rank. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/sentence-transformers/6.2.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 sentence-transformers 的 6.1.0 和 6.2.0 两份 Python 发行文件，CrossEncoder.rank 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 6.1.0 with 6.2.0

Compare the signature of `sentence_transformers.cross_encoder.model.CrossEncoder.rank` in 6.1.0 and 6.2.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `apply_softmax`

## Inspect both wheels

The comparison uses `sentence_transformers-6.1.0-py3-none-any.whl` and `sentence_transformers-6.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sentence_transformers-6.1.0-py3-none-any.whl" "sentence_transformers.cross_encoder.model.CrossEncoder.rank"
python inspect_ai_wheel.py "sentence_transformers-6.2.0-py3-none-any.whl" "sentence_transformers.cross_encoder.model.CrossEncoder.rank"
```

[PyPI · 6.1.0 · 2026-09-18](https://pypi.org/project/sentence-transformers/6.1.0/#files) · [PyPI · 6.2.0 · 2026-10-21](https://pypi.org/project/sentence-transformers/6.2.0/#files)

## A regression check for your project

Search your call sites for `apply_softmax`. Trace one value through the wrapper down to `rank`. Test the call with the same input on 6.1.0 and 6.2.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `apply_softmax` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `apply_softmax` go when you replay a call to `rank` against 6.2.0? Check the wrapper as well as the function signature.
