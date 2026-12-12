---
title: "supervision 0.29.0 · ConfusionMatrix.evaluate_detection_batch adds the named parameter metric_target"
description: "Comparing the 0.28.0 and 0.29.0 Python distributions reveals a change to ConfusionMatrix.evaluate_detection_batch. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-15", "source": "https://pypi.org/project/supervision/0.29.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 supervision 的 0.28.0 和 0.29.0 两份 Python 发行文件，ConfusionMatrix.evaluate_detection_batch 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `supervision.metrics.detection.ConfusionMatrix.evaluate_detection_batch` shows the following differences.

- New named parameters · `metric_target`

## How to check the evidence

The comparison uses `supervision-0.28.0-py3-none-any.whl` and `supervision-0.29.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "supervision-0.28.0-py3-none-any.whl" "supervision.metrics.detection.ConfusionMatrix.evaluate_detection_batch"
python inspect_ai_wheel.py "supervision-0.29.0-py3-none-any.whl" "supervision.metrics.detection.ConfusionMatrix.evaluate_detection_batch"
```

[PyPI · 0.28.0 · 2026-04-30](https://pypi.org/project/supervision/0.28.0/#files) · [PyPI · 0.29.0 · 2026-06-15](https://pypi.org/project/supervision/0.29.0/#files)

## A regression exercise for the application

Use two images of different sizes, each carrying a coloured mark. Keep dimensions, order and returned coordinates in one record.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `metric_target` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which mark would reveal a row-and-column swap most quickly?
