---
title: "docling 2.74.0 · DoclingParseDocumentBackend.load_page adds the named parameter create_words"
description: "Comparing the 2.73.1 and 2.74.0 Python distributions reveals a change to DoclingParseDocumentBackend.load_page. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://pypi.org/project/docling/2.74.0/#files", "publisher": "docling · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 docling 的 2.73.1 和 2.74.0 两份 Python 发行文件，DoclingParseDocumentBackend.load_page 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page` shows the following differences.

- New named parameters · `create_words`, `create_textlines`

## How to check the evidence

The comparison uses `docling-2.73.1-py3-none-any.whl` and `docling-2.74.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "docling-2.73.1-py3-none-any.whl" "docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page"
python inspect_ai_wheel.py "docling-2.74.0-py3-none-any.whl" "docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page"
```

[PyPI · 2.73.1 · 2026-02-13](https://pypi.org/project/docling/2.73.1/#files) · [PyPI · 2.74.0 · 2026-02-17](https://pypi.org/project/docling/2.74.0/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `create_words` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
