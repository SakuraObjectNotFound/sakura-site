---
title: "accelerate 1.14.0 · TensorBoardTracker.log_images makes this parameter optional: step"
description: "Comparing the 1.13.0 and 1.14.0 Python distributions reveals a change to TensorBoardTracker.log_images. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-11", "source": "https://pypi.org/project/accelerate/1.14.0/#files", "publisher": "accelerate · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 accelerate 的 1.13.0 和 1.14.0 两份 Python 发行文件，TensorBoardTracker.log_images 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.13.0 with 1.14.0

Compare the signature of `accelerate.tracking.TensorBoardTracker.log_images` in 1.13.0 and 1.14.0. Start with the arguments your application passes by name.

- Names formerly required in the definition · `step`

## Inspect both wheels

The comparison uses `accelerate-1.13.0-py3-none-any.whl` and `accelerate-1.14.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "accelerate-1.13.0-py3-none-any.whl" "accelerate.tracking.TensorBoardTracker.log_images"
python inspect_ai_wheel.py "accelerate-1.14.0-py3-none-any.whl" "accelerate.tracking.TensorBoardTracker.log_images"
```

[PyPI · 1.13.0 · 2026-03-04](https://pypi.org/project/accelerate/1.13.0/#files) · [PyPI · 1.14.0 · 2026-06-11](https://pypi.org/project/accelerate/1.14.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `log_images`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `step` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `log_images` use when you omit `step` in 1.14.0? Which observable result would you compare with 1.13.0?
