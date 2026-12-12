---
title: "datasets 4.7.0 · Dataset.from_list adds the named parameter on_mixed_types"
description: "Comparing the 4.6.1 and 4.7.0 Python distributions reveals a change to Dataset.from_list. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-09", "source": "https://pypi.org/project/datasets/4.7.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 datasets 的 4.6.1 和 4.7.0 两份 Python 发行文件，Dataset.from_list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `datasets.arrow_dataset.Dataset.from_list` shows the following differences.

- New named parameters · `on_mixed_types`

## How to check the evidence

The comparison uses `datasets-4.6.1-py3-none-any.whl` and `datasets-4.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "datasets-4.6.1-py3-none-any.whl" "datasets.arrow_dataset.Dataset.from_list"
python inspect_ai_wheel.py "datasets-4.7.0-py3-none-any.whl" "datasets.arrow_dataset.Dataset.from_list"
```

[PyPI · 4.6.1 · 2026-02-27](https://pypi.org/project/datasets/4.6.1/#files) · [PyPI · 4.7.0 · 2026-03-09](https://pypi.org/project/datasets/4.7.0/#files)

## A regression exercise for the application

Keep an empty result and a two-page result as local fixtures. Capture item counts, ordering and the stop condition.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `on_mixed_types` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

When page two is empty, which signal tells the caller to stop?
