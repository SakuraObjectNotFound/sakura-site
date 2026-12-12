---
title: "datasets 5.1.0 · distributed.split_dataset_by_node adds the named parameter strategy"
description: "Comparing the 5.0.1 and 5.1.0 Python distributions reveals a change to distributed.split_dataset_by_node. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-05", "source": "https://pypi.org/project/datasets/5.1.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 datasets 的 5.0.1 和 5.1.0 两份 Python 发行文件，distributed.split_dataset_by_node 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 5.0.1 with 5.1.0

Compare the signature of `datasets.distributed.split_dataset_by_node` in 5.0.1 and 5.1.0. Start with the arguments your application passes by name.

- New named parameters · `strategy`

## Inspect both wheels

The comparison uses `datasets-5.0.1-py3-none-any.whl` and `datasets-5.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "datasets-5.0.1-py3-none-any.whl" "datasets.distributed.split_dataset_by_node"
python inspect_ai_wheel.py "datasets-5.1.0-py3-none-any.whl" "datasets.distributed.split_dataset_by_node"
```

[PyPI · 5.0.1 · 2026-07-28](https://pypi.org/project/datasets/5.0.1/#files) · [PyPI · 5.1.0 · 2026-10-05](https://pypi.org/project/datasets/5.1.0/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `strategy` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `split_dataset_by_node` use when you omit `strategy` in 5.1.0? Which observable result would you compare with 5.0.1?
