---
title: "docling-core 2.72.0 · DoclingDocument.validate_tree adds the named parameter raise_on_error"
description: "DoclingDocument.validate_tree names raise_on_error explicitly in docling-core 2.72.0. The 2.71.0 signature leaves it off the list. Zoom past the package name and into the signature to spot this one."
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://pypi.org/project/docling-core/2.72.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "DoclingDocument.validate_tree 在 docling-core 2.72.0 明列了 raise_on_error，2.71.0 的签名没列这一项。只看包名看不出这点变化，放大到函数签名试试。"
updatedDate: 2026-12-12
---

## Comparing 2.71.0 with 2.72.0

Compare the signature of `docling_core.types.doc.document.DoclingDocument.validate_tree` in 2.71.0 and 2.72.0. Start with the arguments your application passes by name.

- New named parameters · `raise_on_error`

## Inspect both wheels

The comparison uses `docling_core-2.71.0-py3-none-any.whl` and `docling_core-2.72.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "docling_core-2.71.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.validate_tree"
python inspect_ai_wheel.py "docling_core-2.72.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.validate_tree"
```

[PyPI · 2.71.0 · 2026-03-30](https://pypi.org/project/docling-core/2.71.0/#files) · [PyPI · 2.72.0 · 2026-04-07](https://pypi.org/project/docling-core/2.72.0/#files)

## A regression check for your project

Take a working 2.71.0 call to `validate_tree` and repeat it on 2.72.0 with the same arguments. Then pass `raise_on_error` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.72.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

`docling_core.types.doc.document.DoclingDocument.validate_tree` gained `raise_on_error` with a default in 2.72.0. I would first replay the call used in 2.71.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `validate_tree` use when you omit `raise_on_error` in 2.72.0? Which observable result would you compare with 2.71.0?
