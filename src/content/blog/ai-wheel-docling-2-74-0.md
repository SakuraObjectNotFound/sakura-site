---
title: "docling 2.74.0 · DoclingParseDocumentBackend.load_page adds the named parameter create_words"
description: "Before copying the new example, ask the old wheel if it knows the name. DoclingParseDocumentBackend.load_page names create_words explicitly in docling 2.74.0. The 2.73.1 signature leaves it off the list."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://pypi.org/project/docling/2.74.0/#files", "publisher": "docling · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "复制新版示例之前，先问问旧包认不认这个名字。DoclingParseDocumentBackend.load_page 在 docling 2.74.0 明列了 create_words，2.73.1 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 2.73.1 with 2.74.0

Compare the signature of `docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page` in 2.73.1 and 2.74.0. Start with the arguments your application passes by name.

- New named parameters · `create_words`, `create_textlines`

## Inspect both wheels

The comparison uses `docling-2.73.1-py3-none-any.whl` and `docling-2.74.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "docling-2.73.1-py3-none-any.whl" "docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page"
python inspect_ai_wheel.py "docling-2.74.0-py3-none-any.whl" "docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page"
```

[PyPI · 2.73.1 · 2026-02-13](https://pypi.org/project/docling/2.73.1/#files) · [PyPI · 2.74.0 · 2026-02-17](https://pypi.org/project/docling/2.74.0/#files)

## A regression check for your project

Take a working 2.73.1 call to `load_page` and repeat it on 2.74.0 with the same arguments. Then pass `create_words` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.74.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page` gained `create_words` with a default in 2.74.0. I would first replay the call used in 2.73.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `docling.backend.docling_parse_backend.DoclingParseDocumentBackend.load_page`? What test would tell you whether it still controls `create_words` after the move from 2.73.1 to 2.74.0?
