---
title: "gluonts 0.17.0 · forecast_generator.log_once adds the named parameter level"
description: "Comparing the 0.16.3 and 0.17.0 Python distributions reveals a change to forecast_generator.log_once. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/gluonts/0.17.0/#files", "publisher": "gluonts · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 gluonts 的 0.16.3 和 0.17.0 两份 Python 发行文件，forecast_generator.log_once 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.16.3 with 0.17.0

Compare the signature of `gluonts.model.forecast_generator.log_once` in 0.16.3 and 0.17.0. Start with the arguments your application passes by name.

- New named parameters · `level`

## Inspect both wheels

The comparison uses `gluonts-0.16.3-py3-none-any.whl` and `gluonts-0.17.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "gluonts-0.16.3-py3-none-any.whl" "gluonts.model.forecast_generator.log_once"
python inspect_ai_wheel.py "gluonts-0.17.0-py3-none-any.whl" "gluonts.model.forecast_generator.log_once"
```

[PyPI · 0.16.3 · 2026-06-29](https://pypi.org/project/gluonts/0.16.3/#files) · [PyPI · 0.17.0 · 2026-07-31](https://pypi.org/project/gluonts/0.17.0/#files)

## A regression check for your project

Take a working 0.16.3 call to `log_once` and repeat it on 0.17.0 with the same arguments. Then pass `level` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.17.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `level` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `log_once` use when you omit `level` in 0.17.0? Which observable result would you compare with 0.16.3?
