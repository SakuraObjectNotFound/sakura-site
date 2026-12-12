---
title: "comet-ml 3.58.1 · console.get_std_logger adds the named parameter strip_inplace_updates"
description: "Comparing the 3.58.0 and 3.58.1 Python distributions reveals a change to console.get_std_logger. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-08", "source": "https://pypi.org/project/comet-ml/3.58.1/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 comet-ml 的 3.58.0 和 3.58.1 两份 Python 发行文件，console.get_std_logger 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.58.0 with 3.58.1

Compare the signature of `comet_ml.console.get_std_logger` in 3.58.0 and 3.58.1. Start with the arguments your application passes by name.

- New named parameters · `strip_inplace_updates`, `inplace_update_min_interval`

## Inspect both wheels

The comparison uses `comet_ml-3.58.0-py3-none-any.whl` and `comet_ml-3.58.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "comet_ml-3.58.0-py3-none-any.whl" "comet_ml.console.get_std_logger"
python inspect_ai_wheel.py "comet_ml-3.58.1-py3-none-any.whl" "comet_ml.console.get_std_logger"
```

[PyPI · 3.58.0 · 2026-05-22](https://pypi.org/project/comet-ml/3.58.0/#files) · [PyPI · 3.58.1 · 2026-06-08](https://pypi.org/project/comet-ml/3.58.1/#files)

## A regression check for your project

Take a working 3.58.0 call to `get_std_logger` and repeat it on 3.58.1 with the same arguments. Then pass `strip_inplace_updates` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.58.1.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `strip_inplace_updates` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_std_logger` use when you omit `strip_inplace_updates` in 3.58.1? Which observable result would you compare with 3.58.0?
