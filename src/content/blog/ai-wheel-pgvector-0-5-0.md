---
title: "pgvector 0.5.0 · SparseVectorField.formfield adds the named parameter form_class"
description: "Comparing the 0.4.2 and 0.5.0 Python distributions reveals a change to SparseVectorField.formfield. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-06", "source": "https://pypi.org/project/pgvector/0.5.0/#files", "publisher": "pgvector · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 pgvector 的 0.4.2 和 0.5.0 两份 Python 发行文件，SparseVectorField.formfield 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `pgvector.django.sparsevec.SparseVectorField.formfield` shows the following differences.

- New named parameters · `form_class`, `choices_form_class`

## How to check the evidence

The comparison uses `pgvector-0.4.2-py3-none-any.whl` and `pgvector-0.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pgvector-0.4.2-py3-none-any.whl" "pgvector.django.sparsevec.SparseVectorField.formfield"
python inspect_ai_wheel.py "pgvector-0.5.0-py3-none-any.whl" "pgvector.django.sparsevec.SparseVectorField.formfield"
```

[PyPI · 0.4.2 · 2025-12-05](https://pypi.org/project/pgvector/0.4.2/#files) · [PyPI · 0.5.0 · 2026-07-06](https://pypi.org/project/pgvector/0.5.0/#files)

## A regression exercise for the application

Query a three-passage collection with two paraphrases and keep the returned IDs in order.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `form_class` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If both queries find the same material, which aspect of the result might still change?
