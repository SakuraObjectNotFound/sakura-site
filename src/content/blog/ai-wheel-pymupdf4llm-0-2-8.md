---
title: "pymupdf4llm 0.2.8 · document_layout.make_page_chunk adds the named parameter string_lengths"
description: "Comparing the 0.2.7 and 0.2.8 Python distributions reveals a change to document_layout.make_page_chunk. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-04", "source": "https://pypi.org/project/pymupdf4llm/0.2.8/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 pymupdf4llm 的 0.2.7 和 0.2.8 两份 Python 发行文件，document_layout.make_page_chunk 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.2.7 with 0.2.8

Compare the signature of `pymupdf4llm.helpers.document_layout.make_page_chunk` in 0.2.7 and 0.2.8. Start with the arguments your application passes by name.

- New named parameters · `string_lengths`
- New names without a default · `string_lengths`

## Inspect both wheels

The comparison uses `pymupdf4llm-0.2.7-py3-none-any.whl` and `pymupdf4llm-0.2.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pymupdf4llm-0.2.7-py3-none-any.whl" "pymupdf4llm.helpers.document_layout.make_page_chunk"
python inspect_ai_wheel.py "pymupdf4llm-0.2.8-py3-none-any.whl" "pymupdf4llm.helpers.document_layout.make_page_chunk"
```

[PyPI · 0.2.7 · 2025-12-07](https://pypi.org/project/pymupdf4llm/0.2.7/#files) · [PyPI · 0.2.8 · 2026-01-04](https://pypi.org/project/pymupdf4llm/0.2.8/#files)

## A regression check for your project

Find a call to `make_page_chunk` in your tests that worked with 0.2.7. Bind its arguments against the 0.2.8 signature. Record where `string_lengths` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `string_lengths` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `string_lengths`? What should happen if it reaches `make_page_chunk` without that value?
