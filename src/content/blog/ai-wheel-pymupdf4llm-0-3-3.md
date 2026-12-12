---
title: "pymupdf4llm 0.3.3 · document_layout.parse_document adds the named parameter force_ocr"
description: "Comparing the 0.2.9 and 0.3.3 Python distributions reveals a change to document_layout.parse_document. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-13", "source": "https://pypi.org/project/pymupdf4llm/0.3.3/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 pymupdf4llm 的 0.2.9 和 0.3.3 两份 Python 发行文件，document_layout.parse_document 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.2.9 with 0.3.3

Compare the signature of `pymupdf4llm.helpers.document_layout.parse_document` in 0.2.9 and 0.3.3. Start with the arguments your application passes by name.

- New named parameters · `force_ocr`, `ocr_function`

## Inspect both wheels

The comparison uses `pymupdf4llm-0.2.9-py3-none-any.whl` and `pymupdf4llm-0.3.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pymupdf4llm-0.2.9-py3-none-any.whl" "pymupdf4llm.helpers.document_layout.parse_document"
python inspect_ai_wheel.py "pymupdf4llm-0.3.3-py3-none-any.whl" "pymupdf4llm.helpers.document_layout.parse_document"
```

[PyPI · 0.2.9 · 2026-01-10](https://pypi.org/project/pymupdf4llm/0.2.9/#files) · [PyPI · 0.3.3 · 2026-02-13](https://pypi.org/project/pymupdf4llm/0.3.3/#files)

## A regression check for your project

Take a working 0.2.9 call to `parse_document` and repeat it on 0.3.3 with the same arguments. Then pass `force_ocr` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.3.3.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `force_ocr` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `parse_document` use when you omit `force_ocr` in 0.3.3? Which observable result would you compare with 0.2.9?
