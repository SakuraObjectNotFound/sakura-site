---
title: "pylate 1.4.0 · ColBERT.tokenize adds the named parameter task"
description: "pylate 1.4.0 adds task to the named parameters of ColBERT.tokenize compared with 1.3.4. Zoom past the package name and into the signature to spot this one."
pubDate: 2026-02-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-25", "source": "https://pypi.org/project/pylate/1.4.0/#files", "publisher": "pylate · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "pylate 1.3.4 → 1.4.0，ColBERT.tokenize 新增显式参数 task。只看包名看不出这点变化，放大到函数签名试试。"
updatedDate: 2026-12-12
---

## Comparing 1.3.4 with 1.4.0

Compare the signature of `pylate.models.colbert.ColBERT.tokenize` in 1.3.4 and 1.4.0. Start with the arguments your application passes by name.

- New named parameters · `task`

## Inspect both wheels

The comparison uses `pylate-1.3.4-py3-none-any.whl` and `pylate-1.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pylate-1.3.4-py3-none-any.whl" "pylate.models.colbert.ColBERT.tokenize"
python inspect_ai_wheel.py "pylate-1.4.0-py3-none-any.whl" "pylate.models.colbert.ColBERT.tokenize"
```

[PyPI · 1.3.4 · 2025-10-16](https://pypi.org/project/pylate/1.3.4/#files) · [PyPI · 1.4.0 · 2026-02-25](https://pypi.org/project/pylate/1.4.0/#files)

## A regression check for your project

Take a working 1.3.4 call to `tokenize` and repeat it on 1.4.0 with the same arguments. Then pass `task` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.4.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`pylate.models.colbert.ColBERT.tokenize` gained `task` with a default in 1.4.0. I would first replay the call used in 1.3.4, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `tokenize` use when you omit `task` in 1.4.0? Which observable result would you compare with 1.3.4?
