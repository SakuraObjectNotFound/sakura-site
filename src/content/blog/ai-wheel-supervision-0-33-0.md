---
title: "supervision 0.33.0 · Detections.with_soft_nms adds the named parameter overlap_metric"
description: "Comparing the 0.32.3 and 0.33.0 Python distributions reveals a change to Detections.with_soft_nms. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-06", "source": "https://pypi.org/project/supervision/0.33.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 supervision 的 0.32.3 和 0.33.0 两份 Python 发行文件，Detections.with_soft_nms 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.32.3 with 0.33.0

Compare the signature of `supervision.detection.core.Detections.with_soft_nms` in 0.32.3 and 0.33.0. Start with the arguments your application passes by name.

- New named parameters · `overlap_metric`, `overlap_on`

## Inspect both wheels

The comparison uses `supervision-0.32.3-py3-none-any.whl` and `supervision-0.33.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "supervision-0.32.3-py3-none-any.whl" "supervision.detection.core.Detections.with_soft_nms"
python inspect_ai_wheel.py "supervision-0.33.0-py3-none-any.whl" "supervision.detection.core.Detections.with_soft_nms"
```

[PyPI · 0.32.3 · 2026-11-26](https://pypi.org/project/supervision/0.32.3/#files) · [PyPI · 0.33.0 · 2026-12-06](https://pypi.org/project/supervision/0.33.0/#files)

## A regression check for your project

Take a working 0.32.3 call to `with_soft_nms` and repeat it on 0.33.0 with the same arguments. Then pass `overlap_metric` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.33.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `overlap_metric` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `with_soft_nms` use when you omit `overlap_metric` in 0.33.0? Which observable result would you compare with 0.32.3?
