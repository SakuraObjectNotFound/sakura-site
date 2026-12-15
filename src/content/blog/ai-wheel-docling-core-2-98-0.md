---
title: "docling-core 2.98.0 · DoclingDocument.save_as_markdown adds the named parameter caption_placement"
description: "docling-core 2.98.0 adds caption_placement to the named parameters of DoclingDocument.save_as_markdown compared with 2.97.2. Is your wrapper still reading the old script?"
pubDate: 2026-09-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-22", "source": "https://pypi.org/project/docling-core/2.98.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "docling-core 2.97.2 → 2.98.0，DoclingDocument.save_as_markdown 新增显式参数 caption_placement。包装函数还背着旧台词吗？"
updatedDate: 2026-12-12
---

## Comparing 2.97.2 with 2.98.0

Compare the signature of `docling_core.types.doc.document.DoclingDocument.save_as_markdown` in 2.97.2 and 2.98.0. Start with the arguments your application passes by name.

- New named parameters · `caption_placement`

## Inspect both wheels

The comparison uses `docling_core-2.97.2-py3-none-any.whl` and `docling_core-2.98.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "docling_core-2.97.2-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_markdown"
python inspect_ai_wheel.py "docling_core-2.98.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_markdown"
```

[PyPI · 2.97.2 · 2026-09-21](https://pypi.org/project/docling-core/2.97.2/#files) · [PyPI · 2.98.0 · 2026-09-22](https://pypi.org/project/docling-core/2.98.0/#files)

## A regression check for your project

Take a working 2.97.2 call to `save_as_markdown` and repeat it on 2.98.0 with the same arguments. Then pass `caption_placement` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.98.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

`docling_core.types.doc.document.DoclingDocument.save_as_markdown` gained `caption_placement` with a default in 2.98.0. I would first replay the call used in 2.97.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `save_as_markdown` use when you omit `caption_placement` in 2.98.0? Which observable result would you compare with 2.97.2?
