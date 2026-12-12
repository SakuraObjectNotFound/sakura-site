---
title: "docling-core 2.88.0 · DoclingDocument.save_as_markdown adds the named parameter enable_chart_tables"
description: "Comparing the 2.87.1 and 2.88.0 Python distributions reveals a change to DoclingDocument.save_as_markdown. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/docling-core/2.88.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 docling-core 的 2.87.1 和 2.88.0 两份 Python 发行文件，DoclingDocument.save_as_markdown 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.87.1 with 2.88.0

Compare the signature of `docling_core.types.doc.document.DoclingDocument.save_as_markdown` in 2.87.1 and 2.88.0. Start with the arguments your application passes by name.

- New named parameters · `enable_chart_tables`, `traverse_pictures`

## Inspect both wheels

The comparison uses `docling_core-2.87.1-py3-none-any.whl` and `docling_core-2.88.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "docling_core-2.87.1-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_markdown"
python inspect_ai_wheel.py "docling_core-2.88.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_markdown"
```

[PyPI · 2.87.1 · 2026-07-15](https://pypi.org/project/docling-core/2.87.1/#files) · [PyPI · 2.88.0 · 2026-07-27](https://pypi.org/project/docling-core/2.88.0/#files)

## A regression check for your project

Take a working 2.87.1 call to `save_as_markdown` and repeat it on 2.88.0 with the same arguments. Then pass `enable_chart_tables` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.88.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

`docling_core.types.doc.document.DoclingDocument.save_as_markdown` gained `enable_chart_tables` with a default in 2.88.0. I would first replay the call used in 2.87.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `docling_core.types.doc.document.DoclingDocument.save_as_markdown`? What test would tell you whether it still controls `enable_chart_tables` after the move from 2.87.1 to 2.88.0?
