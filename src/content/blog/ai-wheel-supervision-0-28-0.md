---
title: "supervision 0.28.0 · internal.format_warning adds the named parameter message"
description: "Comparing the 0.27.0 and 0.28.0 Python distributions reveals a change to internal.format_warning. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-30", "source": "https://pypi.org/project/supervision/0.28.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 supervision 的 0.27.0 和 0.28.0 两份 Python 发行文件，internal.format_warning 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `supervision.utils.internal.format_warning` shows the following differences.

- New named parameters · `message`
- Names found only in the earlier definition · `msg`
- New names without a default · `message`
- Names formerly required in the definition · `msg`

## How to check the evidence

The comparison uses `supervision-0.27.0-py3-none-any.whl` and `supervision-0.28.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "supervision-0.27.0-py3-none-any.whl" "supervision.utils.internal.format_warning"
python inspect_ai_wheel.py "supervision-0.28.0-py3-none-any.whl" "supervision.utils.internal.format_warning"
```

[PyPI · 0.27.0 · 2025-11-16](https://pypi.org/project/supervision/0.27.0/#files) · [PyPI · 0.28.0 · 2026-04-30](https://pypi.org/project/supervision/0.28.0/#files)

## A regression exercise for the application

Use two images of different sizes, each carrying a coloured mark. Keep dimensions, order and returned coordinates in one record.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `message` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which mark would reveal a row-and-column swap most quickly?
