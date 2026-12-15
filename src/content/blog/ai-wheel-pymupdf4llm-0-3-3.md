---
title: "pymupdf4llm 0.3.3 · document_layout.parse_document adds the named parameter force_ocr"
description: "pymupdf4llm 0.3.3 adds force_ocr to the named parameters of document_layout.parse_document compared with 0.2.9. Meet the new arrival. Did it bring a default?"
pubDate: 2026-02-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-13", "source": "https://pypi.org/project/pymupdf4llm/0.3.3/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "pymupdf4llm 0.2.9 → 0.3.3，document_layout.parse_document 新增显式参数 force_ocr。升级前先认认这位新同事，它有默认值吗？"
updatedDate: 2026-12-12
---

## Comparing 0.2.9 with 0.3.3

Compare the signature of `pymupdf4llm.helpers.document_layout.parse_document` in 0.2.9 and 0.3.3. Start with the arguments your application passes by name.

- New named parameters · `force_ocr`, `ocr_function`

## Inspect both wheels

The comparison uses `pymupdf4llm-0.2.9-py3-none-any.whl` and `pymupdf4llm-0.3.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pymupdf4llm-0.2.9-py3-none-any.whl" "pymupdf4llm.helpers.document_layout.parse_document"
python inspect_ai_wheel.py "pymupdf4llm-0.3.3-py3-none-any.whl" "pymupdf4llm.helpers.document_layout.parse_document"
```

[PyPI · 0.2.9 · 2026-01-10](https://pypi.org/project/pymupdf4llm/0.2.9/#files) · [PyPI · 0.3.3 · 2026-02-13](https://pypi.org/project/pymupdf4llm/0.3.3/#files)

## A regression check for your project

Take a working 0.2.9 call to `parse_document` and repeat it on 0.3.3 with the same arguments. Then pass `force_ocr` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.3.3.

[This month in AI](/ai/month/2026-02/)

## Reflections

`pymupdf4llm.helpers.document_layout.parse_document` gained `force_ocr` with a default in 0.3.3. I would first replay the call used in 0.2.9, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `pymupdf4llm.helpers.document_layout.parse_document`? What test would tell you whether it still controls `force_ocr` after the move from 0.2.9 to 0.3.3?
