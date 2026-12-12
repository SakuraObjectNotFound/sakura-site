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
updatedDate: 2026-12-12
---

## Comparing 0.4.2 with 0.5.0

Compare the signature of `pgvector.django.sparsevec.SparseVectorField.formfield` in 0.4.2 and 0.5.0. Start with the arguments your application passes by name.

- New named parameters · `form_class`, `choices_form_class`

## Inspect both wheels

The comparison uses `pgvector-0.4.2-py3-none-any.whl` and `pgvector-0.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pgvector-0.4.2-py3-none-any.whl" "pgvector.django.sparsevec.SparseVectorField.formfield"
python inspect_ai_wheel.py "pgvector-0.5.0-py3-none-any.whl" "pgvector.django.sparsevec.SparseVectorField.formfield"
```

[PyPI · 0.4.2 · 2025-12-05](https://pypi.org/project/pgvector/0.4.2/#files) · [PyPI · 0.5.0 · 2026-07-06](https://pypi.org/project/pgvector/0.5.0/#files)

## A regression check for your project

Take a working 0.4.2 call to `formfield` and repeat it on 0.5.0 with the same arguments. Then pass `form_class` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.5.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

`pgvector.django.sparsevec.SparseVectorField.formfield` gained `form_class` with a default in 0.5.0. I would first replay the call used in 0.4.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `pgvector.django.sparsevec.SparseVectorField.formfield`? What test would tell you whether it still controls `form_class` after the move from 0.4.2 to 0.5.0?
