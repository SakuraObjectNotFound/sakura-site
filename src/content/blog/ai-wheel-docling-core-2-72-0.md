---
title: "docling-core 2.72.0 · DoclingDocument.validate_tree adds the named parameter raise_on_error"
description: "Comparing the 2.71.0 and 2.72.0 Python distributions reveals a change to DoclingDocument.validate_tree. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://pypi.org/project/docling-core/2.72.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 docling-core 的 2.71.0 和 2.72.0 两份 Python 发行文件，DoclingDocument.validate_tree 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.71.0 with 2.72.0

Compare the signature of `docling_core.types.doc.document.DoclingDocument.validate_tree` in 2.71.0 and 2.72.0. Start with the arguments your application passes by name.

- New named parameters · `raise_on_error`

## Inspect both wheels

The comparison uses `docling_core-2.71.0-py3-none-any.whl` and `docling_core-2.72.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "docling_core-2.71.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.validate_tree"
python inspect_ai_wheel.py "docling_core-2.72.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.validate_tree"
```

[PyPI · 2.71.0 · 2026-03-30](https://pypi.org/project/docling-core/2.71.0/#files) · [PyPI · 2.72.0 · 2026-04-07](https://pypi.org/project/docling-core/2.72.0/#files)

## A regression check for your project

Take a working 2.71.0 call to `validate_tree` and repeat it on 2.72.0 with the same arguments. Then pass `raise_on_error` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.72.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `raise_on_error` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `validate_tree` use when you omit `raise_on_error` in 2.72.0? Which observable result would you compare with 2.71.0?
