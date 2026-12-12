---
title: "pymilvus 2.6.13 · decorators.deprecated adds the named parameter api_name"
description: "Comparing the 2.6.12 and 2.6.13 Python distributions reveals a change to decorators.deprecated. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-07", "source": "https://pypi.org/project/pymilvus/2.6.13/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 pymilvus 的 2.6.12 和 2.6.13 两份 Python 发行文件，decorators.deprecated 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.6.12 with 2.6.13

Compare the signature of `pymilvus.decorators.deprecated` in 2.6.12 and 2.6.13. Start with the arguments your application passes by name.

- New named parameters · `api_name`, `replacement`, `reason`
- Names found only in the earlier definition · `func`
- Names formerly required in the definition · `func`

## Inspect both wheels

The comparison uses `pymilvus-2.6.12-py3-none-any.whl` and `pymilvus-2.6.13-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pymilvus-2.6.12-py3-none-any.whl" "pymilvus.decorators.deprecated"
python inspect_ai_wheel.py "pymilvus-2.6.13-py3-none-any.whl" "pymilvus.decorators.deprecated"
```

[PyPI · 2.6.12 · 2026-04-09](https://pypi.org/project/pymilvus/2.6.12/#files) · [PyPI · 2.6.13 · 2026-05-07](https://pypi.org/project/pymilvus/2.6.13/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

For `pymilvus 2.6.13`, I would search configuration dictionaries for `func`. The signature of `pymilvus.decorators.deprecated` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `pymilvus.decorators.deprecated`? What test would tell you whether it still controls `func` after the move from 2.6.12 to 2.6.13?
