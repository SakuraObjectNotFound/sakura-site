---
title: "sentence-transformers 6.0.0 · SparseTripletEvaluator.embed_inputs adds the named parameter encode_fn_name"
description: "Comparing the 5.7.0 and 6.0.0 Python distributions reveals a change to SparseTripletEvaluator.embed_inputs. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-18", "source": "https://pypi.org/project/sentence-transformers/6.0.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 sentence-transformers 的 5.7.0 和 6.0.0 两份 Python 发行文件，SparseTripletEvaluator.embed_inputs 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 5.7.0 with 6.0.0

Compare the signature of `sentence_transformers.sparse_encoder.evaluation.sparse_triplet.SparseTripletEvaluator.embed_inputs` in 5.7.0 and 6.0.0. Start with the arguments your application passes by name.

- New named parameters · `encode_fn_name`

## Inspect both wheels

The comparison uses `sentence_transformers-5.7.0-py3-none-any.whl` and `sentence_transformers-6.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sentence_transformers-5.7.0-py3-none-any.whl" "sentence_transformers.sparse_encoder.evaluation.sparse_triplet.SparseTripletEvaluator.embed_inputs"
python inspect_ai_wheel.py "sentence_transformers-6.0.0-py3-none-any.whl" "sentence_transformers.sparse_encoder.evaluation.sparse_triplet.SparseTripletEvaluator.embed_inputs"
```

[PyPI · 5.7.0 · 2026-08-06](https://pypi.org/project/sentence-transformers/5.7.0/#files) · [PyPI · 6.0.0 · 2026-08-18](https://pypi.org/project/sentence-transformers/6.0.0/#files)

## A regression check for your project

Take a working 5.7.0 call to `embed_inputs` and repeat it on 6.0.0 with the same arguments. Then pass `encode_fn_name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 6.0.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `encode_fn_name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `embed_inputs` use when you omit `encode_fn_name` in 6.0.0? Which observable result would you compare with 5.7.0?
