---
title: "mlx-vlm 0.4.3 · generate.run_image adds the named parameter annotator_name"
description: "Comparing the 0.4.2 and 0.4.3 Python distributions reveals a change to generate.run_image. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://pypi.org/project/mlx-vlm/0.4.3/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-vlm 的 0.4.2 和 0.4.3 两份 Python 发行文件，generate.run_image 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `mlx_vlm.models.sam3.generate.run_image` shows the following differences.

- New named parameters · `annotator_name`, `opacity`, `contour_thickness`

## How to check the evidence

The comparison uses `mlx_vlm-0.4.2-py3-none-any.whl` and `mlx_vlm-0.4.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.4.2-py3-none-any.whl" "mlx_vlm.models.sam3.generate.run_image"
python inspect_ai_wheel.py "mlx_vlm-0.4.3-py3-none-any.whl" "mlx_vlm.models.sam3.generate.run_image"
```

[PyPI · 0.4.2 · 2026-03-28](https://pypi.org/project/mlx-vlm/0.4.2/#files) · [PyPI · 0.4.3 · 2026-04-02](https://pypi.org/project/mlx-vlm/0.4.3/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `annotator_name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?
