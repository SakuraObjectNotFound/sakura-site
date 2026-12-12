---
title: "pymupdf4llm 1.28.0 · utils.table_to_markdown adds the named parameter cells"
description: "Comparing the 0.3.4 and 1.28.0 Python distributions reveals a change to utils.table_to_markdown. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/pymupdf4llm/1.28.0/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 pymupdf4llm 的 0.3.4 和 1.28.0 两份 Python 发行文件，utils.table_to_markdown 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.3.4 with 1.28.0

Compare the signature of `pymupdf4llm.helpers.utils.table_to_markdown` in 0.3.4 and 1.28.0. Start with the arguments your application passes by name.

- New named parameters · `cells`
- Names found only in the earlier definition · `table_blocks`, `table_item`, `markdown`, `ocrpage`
- New names without a default · `cells`
- Names formerly required in the definition · `table_blocks`, `table_item`

## Inspect both wheels

The comparison uses `pymupdf4llm-0.3.4-py3-none-any.whl` and `pymupdf4llm-1.28.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pymupdf4llm-0.3.4-py3-none-any.whl" "pymupdf4llm.helpers.utils.table_to_markdown"
python inspect_ai_wheel.py "pymupdf4llm-1.28.0-py3-none-any.whl" "pymupdf4llm.helpers.utils.table_to_markdown"
```

[PyPI · 0.3.4 · 2026-02-14](https://pypi.org/project/pymupdf4llm/0.3.4/#files) · [PyPI · 1.28.0 · 2026-06-29](https://pypi.org/project/pymupdf4llm/1.28.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `cells` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `cells`? What should happen if it reaches `table_to_markdown` without that value?
