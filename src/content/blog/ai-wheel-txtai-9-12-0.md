---
title: "txtai 9.12.0 · APIFactory.get adds the named parameter path"
description: "Comparing the 9.11.0 and 9.12.0 Python distributions reveals a change to APIFactory.get. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/txtai/9.12.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 txtai 的 9.11.0 和 9.12.0 两份 Python 发行文件，APIFactory.get 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `txtai.api.factory.APIFactory.get` shows the following differences.

- New named parameters · `path`, `base`
- Names found only in the earlier definition · `api`
- New names without a default · `path`
- Names formerly required in the definition · `api`

## How to check the evidence

The comparison uses `txtai-9.11.0-py3-none-any.whl` and `txtai-9.12.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "txtai-9.11.0-py3-none-any.whl" "txtai.api.factory.APIFactory.get"
python inspect_ai_wheel.py "txtai-9.12.0-py3-none-any.whl" "txtai.api.factory.APIFactory.get"
```

[PyPI · 9.11.0 · 2026-07-01](https://pypi.org/project/txtai/9.11.0/#files) · [PyPI · 9.12.0 · 2026-07-30](https://pypi.org/project/txtai/9.12.0/#files)

## A regression exercise for the application

Keep an empty result and a two-page result as local fixtures. Capture item counts, ordering and the stop condition.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `path` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

When page two is empty, which signal tells the caller to stop?
