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
updatedDate: 2026-12-12
---

## Comparing 2.73.1 with 2.74.0

Compare the signature of `docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page` in 2.73.1 and 2.74.0. Start with the arguments your application passes by name.

- New named parameters · `create_words`, `create_textlines`

## Inspect both wheels

The comparison uses `docling-2.73.1-py3-none-any.whl` and `docling-2.74.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "docling-2.73.1-py3-none-any.whl" "docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page"
python inspect_ai_wheel.py "docling-2.74.0-py3-none-any.whl" "docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page"
```

[PyPI · 2.73.1 · 2026-02-13](https://pypi.org/project/docling/2.73.1/#files) · [PyPI · 2.74.0 · 2026-02-17](https://pypi.org/project/docling/2.74.0/#files)

## A regression check for your project

Take a working 2.73.1 call to `load_page` and repeat it on 2.74.0 with the same arguments. Then pass `create_words` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.74.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `create_words` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `load_page` use when you omit `create_words` in 2.74.0? Which observable result would you compare with 2.73.1?
