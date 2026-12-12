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
---

## What changed in the distributions

The definition of `docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive` shows the following differences.

- New named parameters · `allow_local_media`, `source`

## How to check the evidence

The comparison uses `docling_core-2.107.1-py3-none-any.whl` and `docling_core-2.108.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "docling_core-2.107.1-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive"
python inspect_ai_wheel.py "docling_core-2.108.0-py3-none-any.whl" "docling_core.types.doc.document.DoclingDocument.save_as_doclang_archive"
```

[PyPI · 2.107.1 · 2026-11-16](https://pypi.org/project/docling-core/2.107.1/#files) · [PyPI · 2.108.0 · 2026-11-20](https://pypi.org/project/docling-core/2.108.0/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `allow_local_media` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
