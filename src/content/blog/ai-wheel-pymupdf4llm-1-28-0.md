---
title: "pymupdf4llm 1.28.0 · utils.table_to_markdown adds the named parameter cells"
description: "Compare utils.table_to_markdown in pymupdf4llm 0.3.4 and 1.28.0. The newer signature names cells explicitly. It’s on the nameplate now. Did your old code ever pass it?"
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/pymupdf4llm/1.28.0/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "从 pymupdf4llm 0.3.4 升到 1.28.0，cells 出现在 utils.table_to_markdown 的显式形参里。新版把名字写在明处了，旧代码传过它吗？"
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

```shell
python inspect_ai_wheel.py "pymupdf4llm-0.3.4-py3-none-any.whl" "pymupdf4llm.helpers.utils.table_to_markdown"
python inspect_ai_wheel.py "pymupdf4llm-1.28.0-py3-none-any.whl" "pymupdf4llm.helpers.utils.table_to_markdown"
```

[PyPI · 0.3.4 · 2026-02-14](https://pypi.org/project/pymupdf4llm/0.3.4/#files) · [PyPI · 1.28.0 · 2026-06-29](https://pypi.org/project/pymupdf4llm/1.28.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

`pymupdf4llm.helpers.utils.table_to_markdown` requires `cells` in 1.28.0. The name `table_blocks` from 0.3.4 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `pymupdf4llm.helpers.utils.table_to_markdown`? What test would tell you whether it still controls `cells` after the move from 0.3.4 to 1.28.0?
