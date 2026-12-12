---
title: "lightgbm 4.7.0 · LGBMModel.fit adds the named parameter eval_X"
description: "Comparing the 4.6.0 and 4.7.0 Python distributions reveals a change to LGBMModel.fit. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-18", "source": "https://pypi.org/project/lightgbm/4.7.0/#files", "publisher": "lightgbm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 lightgbm 的 4.6.0 和 4.7.0 两份 Python 发行文件，LGBMModel.fit 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 4.6.0 with 4.7.0

Compare the signature of `lightgbm.sklearn.LGBMModel.fit` in 4.6.0 and 4.7.0. Start with the arguments your application passes by name.

- New named parameters · `eval_X`, `eval_y`

## Inspect both wheels

The comparison uses `lightgbm-4.6.0-py3-none-win_amd64.whl` and `lightgbm-4.7.0-py3-none-win_amd64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "lightgbm-4.6.0-py3-none-win_amd64.whl" "lightgbm.sklearn.LGBMModel.fit"
python inspect_ai_wheel.py "lightgbm-4.7.0-py3-none-win_amd64.whl" "lightgbm.sklearn.LGBMModel.fit"
```

[PyPI · 4.6.0 · 2025-02-15](https://pypi.org/project/lightgbm/4.6.0/#files) · [PyPI · 4.7.0 · 2026-07-18](https://pypi.org/project/lightgbm/4.7.0/#files)

## A regression check for your project

Take a working 4.6.0 call to `fit` and repeat it on 4.7.0 with the same arguments. Then pass `eval_X` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.7.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `eval_X` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `fit` use when you omit `eval_X` in 4.7.0? Which observable result would you compare with 4.6.0?
