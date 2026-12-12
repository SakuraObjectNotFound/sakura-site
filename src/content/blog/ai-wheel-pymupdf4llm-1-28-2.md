---
title: "pymupdf4llm 1.28.2 · document_layout.parse_document adds the named parameter render_html_tables"
description: "Comparing the 1.28.0 and 1.28.2 Python distributions reveals a change to document_layout.parse_document. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-06", "source": "https://pypi.org/project/pymupdf4llm/1.28.2/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 pymupdf4llm 的 1.28.0 和 1.28.2 两份 Python 发行文件，document_layout.parse_document 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.28.0 with 1.28.2

Compare the signature of `pymupdf4llm.helpers.document_layout.parse_document` in 1.28.0 and 1.28.2. Start with the arguments your application passes by name.

- New named parameters · `render_html_tables`, `edge_threshold`

## Inspect both wheels

The comparison uses `pymupdf4llm-1.28.0-py3-none-any.whl` and `pymupdf4llm-1.28.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pymupdf4llm-1.28.0-py3-none-any.whl" "pymupdf4llm.helpers.document_layout.parse_document"
python inspect_ai_wheel.py "pymupdf4llm-1.28.2-py3-none-any.whl" "pymupdf4llm.helpers.document_layout.parse_document"
```

[PyPI · 1.28.0 · 2026-06-29](https://pypi.org/project/pymupdf4llm/1.28.0/#files) · [PyPI · 1.28.2 · 2026-08-06](https://pypi.org/project/pymupdf4llm/1.28.2/#files)

## A regression check for your project

Take a working 1.28.0 call to `parse_document` and repeat it on 1.28.2 with the same arguments. Then pass `render_html_tables` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.28.2.

[This month in AI](/ai/month/2026-08/)

## Reflections

`pymupdf4llm.helpers.document_layout.parse_document` gained `render_html_tables` with a default in 1.28.2. I would first replay the call used in 1.28.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `pymupdf4llm.helpers.document_layout.parse_document`? What test would tell you whether it still controls `render_html_tables` after the move from 1.28.0 to 1.28.2?
