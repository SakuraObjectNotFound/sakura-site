---
title: "docling-core 2.108.0 · DoclingDocument.save_as_doclang_archive adds the named parameter allow_local_media"
description: "A new name in the signature. Check the small print before filling it in. DoclingDocument.save_as_doclang_archive names allow_local_media explicitly in docling-core 2.108.0. The 2.107.1 signature leaves it off the list."
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/docling-core/2.108.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "签名多了位来客，先别急着给它填值。DoclingDocument.save_as_doclang_archive 在 docling-core 2.108.0 明列了 allow_local_media，2.107.1 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 2.107.1 with 2.108.0

Compare the signature of `docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive` in 2.107.1 and 2.108.0. Start with the arguments your application passes by name.

- New named parameters · `allow_local_media`, `source`

## Inspect both wheels

The comparison uses `docling_core-2.107.1-py3-none-any.whl` and `docling_core-2.108.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "docling_core-2.107.1-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive"
python inspect_ai_wheel.py "docling_core-2.108.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive"
```

[PyPI · 2.107.1 · 2026-11-16](https://pypi.org/project/docling-core/2.107.1/#files) · [PyPI · 2.108.0 · 2026-11-20](https://pypi.org/project/docling-core/2.108.0/#files)

## A regression check for your project

Take a working 2.107.1 call to `save_as_doclang_archive` and repeat it on 2.108.0 with the same arguments. Then pass `allow_local_media` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.108.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

`docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive` gained `allow_local_media` with a default in 2.108.0. I would first replay the call used in 2.107.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive`? What test would tell you whether it still controls `allow_local_media` after the move from 2.107.1 to 2.108.0?
