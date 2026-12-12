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
updatedDate: 2026-12-12
---

## Comparing 6.2.0 with 6.3.0

Compare the signature of `sentence_transformers.multi_vector_encoder.model.MultiVectorEncoder.encode_document` in 6.2.0 and 6.3.0. Start with the arguments your application passes by name.

- New named parameters · `truncate_dim`

## Inspect both wheels

The comparison uses `sentence_transformers-6.2.0-py3-none-any.whl` and `sentence_transformers-6.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sentence_transformers-6.2.0-py3-none-any.whl" "sentence_transformers.multi_vector_encoder.model.MultiVectorEncoder.encode_document"
python inspect_ai_wheel.py "sentence_transformers-6.3.0-py3-none-any.whl" "sentence_transformers.multi_vector_encoder.model.MultiVectorEncoder.encode_document"
```

[PyPI · 6.2.0 · 2026-10-21](https://pypi.org/project/sentence-transformers/6.2.0/#files) · [PyPI · 6.3.0 · 2026-11-11](https://pypi.org/project/sentence-transformers/6.3.0/#files)

## A regression check for your project

Take a working 6.2.0 call to `encode_document` and repeat it on 6.3.0 with the same arguments. Then pass `truncate_dim` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 6.3.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `truncate_dim` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `encode_document` use when you omit `truncate_dim` in 6.3.0? Which observable result would you compare with 6.2.0?
