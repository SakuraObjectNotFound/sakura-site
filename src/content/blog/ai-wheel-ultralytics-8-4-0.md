---
title: "ultralytics 8.4.0 · BboxLoss.forward adds the named parameter imgsz"
description: "Comparing the 8.3.253 and 8.4.0 Python distributions reveals a change to BboxLoss.forward. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-14", "source": "https://pypi.org/project/ultralytics/8.4.0/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 ultralytics 的 8.3.253 和 8.4.0 两份 Python 发行文件，BboxLoss.forward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `ultralytics.utils.loss.BboxLoss.forward` shows the following differences.

- New named parameters · `imgsz`, `stride`
- New names without a default · `imgsz`, `stride`

## How to check the evidence

The comparison uses `ultralytics-8.3.253-py3-none-any.whl` and `ultralytics-8.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "ultralytics-8.3.253-py3-none-any.whl" "ultralytics.utils.loss.BboxLoss.forward"
python inspect_ai_wheel.py "ultralytics-8.4.0-py3-none-any.whl" "ultralytics.utils.loss.BboxLoss.forward"
```

[PyPI · 8.3.253 · 2026-01-13](https://pypi.org/project/ultralytics/8.3.253/#files) · [PyPI · 8.4.0 · 2026-01-14](https://pypi.org/project/ultralytics/8.4.0/#files)

## A regression exercise for the application

Use two images of different sizes, each carrying a coloured mark. Keep dimensions, order and returned coordinates in one record.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `imgsz` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which mark would reveal a row-and-column swap most quickly?
