---
title: "xgboost 3.2.0 · Booster.boost adds the named parameter fobj"
description: "Comparing the 3.1.3 and 3.2.0 Python distributions reveals a change to Booster.boost. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/xgboost/3.2.0/#files", "publisher": "xgboost · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 xgboost 的 3.1.3 和 3.2.0 两份 Python 发行文件，Booster.boost 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.1.3 with 3.2.0

Compare the signature of `xgboost.core.Booster.boost` in 3.1.3 and 3.2.0. Start with the arguments your application passes by name.

- New named parameters · `fobj`
- Names formerly required in the definition · `grad`, `hess`

## Inspect both wheels

The comparison uses `xgboost-3.1.3-py3-none-macosx_12_0_arm64.whl` and `xgboost-3.2.0-py3-none-macosx_12_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "xgboost-3.1.3-py3-none-macosx_12_0_arm64.whl" "xgboost.core.Booster.boost"
python inspect_ai_wheel.py "xgboost-3.2.0-py3-none-macosx_12_0_arm64.whl" "xgboost.core.Booster.boost"
```

[PyPI · 3.1.3 · 2026-01-10](https://pypi.org/project/xgboost/3.1.3/#files) · [PyPI · 3.2.0 · 2026-02-10](https://pypi.org/project/xgboost/3.2.0/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `fobj` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `boost` use when you omit `fobj` in 3.2.0? Which observable result would you compare with 3.1.3?
