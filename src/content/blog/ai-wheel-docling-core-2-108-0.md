---
title: "docling-core 2.108.0 · DoclingDocument.save_as_doclang_archive adds the named parameter allow_local_media"
description: "Comparing the 2.107.1 and 2.108.0 Python distributions reveals a change to DoclingDocument.save_as_doclang_archive. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/docling-core/2.108.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 docling-core 的 2.107.1 和 2.108.0 两份 Python 发行文件，DoclingDocument.save_as_doclang_archive 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.107.1 with 2.108.0

Compare the signature of `docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive` in 2.107.1 and 2.108.0. Start with the arguments your application passes by name.

- New named parameters · `allow_local_media`, `source`

## Inspect both wheels

The comparison uses `docling_core-2.107.1-py3-none-any.whl` and `docling_core-2.108.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "docling_core-2.107.1-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive"
python inspect_ai_wheel.py "docling_core-2.108.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive"
```

[PyPI · 2.107.1 · 2026-11-16](https://pypi.org/project/docling-core/2.107.1/#files) · [PyPI · 2.108.0 · 2026-11-20](https://pypi.org/project/docling-core/2.108.0/#files)

## A regression check for your project

Take a working 2.107.1 call to `save_as_doclang_archive` and repeat it on 2.108.0 with the same arguments. Then pass `allow_local_media` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.108.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `allow_local_media` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `save_as_doclang_archive` use when you omit `allow_local_media` in 2.108.0? Which observable result would you compare with 2.107.1?
