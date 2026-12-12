---
title: "sentence-transformers 6.3.0 · MultiVectorEncoder.encode_document adds the named parameter truncate_dim"
description: "Comparing the 6.2.0 and 6.3.0 Python distributions reveals a change to MultiVectorEncoder.encode_document. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-11", "source": "https://pypi.org/project/sentence-transformers/6.3.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 sentence-transformers 的 6.2.0 和 6.3.0 两份 Python 发行文件，MultiVectorEncoder.encode_document 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `sentence_transformers.multi_vector_encoder.model.MultiVectorEncoder.encode_document` shows the following differences.

- New named parameters · `truncate_dim`

## How to check the evidence

The comparison uses `sentence_transformers-6.2.0-py3-none-any.whl` and `sentence_transformers-6.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sentence_transformers-6.2.0-py3-none-any.whl" "sentence_transformers.multi_vector_encoder.model.MultiVectorEncoder.encode_document"
python inspect_ai_wheel.py "sentence_transformers-6.3.0-py3-none-any.whl" "sentence_transformers.multi_vector_encoder.model.MultiVectorEncoder.encode_document"
```

[PyPI · 6.2.0 · 2026-10-21](https://pypi.org/project/sentence-transformers/6.2.0/#files) · [PyPI · 6.3.0 · 2026-11-11](https://pypi.org/project/sentence-transformers/6.3.0/#files)

## A regression exercise for the application

Query a three-passage collection with two paraphrases and keep the returned IDs in order.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `truncate_dim` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If both queries find the same material, which aspect of the result might still change?
