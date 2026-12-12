---
title: "sentence-transformers 5.5.0 · Transformer.preprocess adds the named parameter processing_kwargs"
description: "Comparing the 5.4.1 and 5.5.0 Python distributions reveals a change to Transformer.preprocess. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/sentence-transformers/5.5.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 sentence-transformers 的 5.4.1 和 5.5.0 两份 Python 发行文件，Transformer.preprocess 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 5.4.1 with 5.5.0

Compare the signature of `sentence_transformers.base.modules.transformer.Transformer.preprocess` in 5.4.1 and 5.5.0. Start with the arguments your application passes by name.

- New named parameters · `processing_kwargs`

## Inspect both wheels

The comparison uses `sentence_transformers-5.4.1-py3-none-any.whl` and `sentence_transformers-5.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sentence_transformers-5.4.1-py3-none-any.whl" "sentence_transformers.base.modules.transformer.Transformer.preprocess"
python inspect_ai_wheel.py "sentence_transformers-5.5.0-py3-none-any.whl" "sentence_transformers.base.modules.transformer.Transformer.preprocess"
```

[PyPI · 5.4.1 · 2026-04-14](https://pypi.org/project/sentence-transformers/5.4.1/#files) · [PyPI · 5.5.0 · 2026-05-12](https://pypi.org/project/sentence-transformers/5.5.0/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `processing_kwargs` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `preprocess` use when you omit `processing_kwargs` in 5.5.0? Which observable result would you compare with 5.4.1?
