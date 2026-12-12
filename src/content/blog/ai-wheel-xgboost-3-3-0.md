---
title: "xgboost 3.3.0 · dask.make_categorical adds the named parameter n_targets"
description: "Comparing the 3.2.0 and 3.3.0 Python distributions reveals a change to dask.make_categorical. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-17", "source": "https://pypi.org/project/xgboost/3.3.0/#files", "publisher": "xgboost · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 xgboost 的 3.2.0 和 3.3.0 两份 Python 发行文件，dask.make_categorical 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.2.0 with 3.3.0

Compare the signature of `xgboost.testing.dask.make_categorical` in 3.2.0 and 3.3.0. Start with the arguments your application passes by name.

- New named parameters · `n_targets`

## Inspect both wheels

The comparison uses `xgboost-3.2.0-py3-none-macosx_12_0_arm64.whl` and `xgboost-3.3.0-py3-none-macosx_12_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "xgboost-3.2.0-py3-none-macosx_12_0_arm64.whl" "xgboost.testing.dask.make_categorical"
python inspect_ai_wheel.py "xgboost-3.3.0-py3-none-macosx_12_0_arm64.whl" "xgboost.testing.dask.make_categorical"
```

[PyPI · 3.2.0 · 2026-02-10](https://pypi.org/project/xgboost/3.2.0/#files) · [PyPI · 3.3.0 · 2026-06-17](https://pypi.org/project/xgboost/3.3.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `n_targets` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `make_categorical` use when you omit `n_targets` in 3.3.0? Which observable result would you compare with 3.2.0?
