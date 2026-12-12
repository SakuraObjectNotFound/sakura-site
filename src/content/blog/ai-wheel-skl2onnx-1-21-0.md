---
title: "skl2onnx 1.21.0 · nearest_neighbours.onnx_nearest_neighbors_indices_radius adds the named parameter outlier_label"
description: "Comparing the 1.20.0 and 1.21.0 Python distributions reveals a change to nearest_neighbours.onnx_nearest_neighbors_indices_radius. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/skl2onnx/1.21.0/#files", "publisher": "skl2onnx · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 skl2onnx 的 1.20.0 和 1.21.0 两份 Python 发行文件，nearest_neighbours.onnx_nearest_neighbors_indices_radius 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.20.0 with 1.21.0

Compare the signature of `skl2onnx.operator_converters.nearest_neighbours.onnx_nearest_neighbors_indices_radius` in 1.20.0 and 1.21.0. Start with the arguments your application passes by name.

- New named parameters · `outlier_label`

## Inspect both wheels

The comparison uses `skl2onnx-1.20.0-py3-none-any.whl` and `skl2onnx-1.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "skl2onnx-1.20.0-py3-none-any.whl" "skl2onnx.operator_converters.nearest_neighbours.onnx_nearest_neighbors_indices_radius"
python inspect_ai_wheel.py "skl2onnx-1.21.0-py3-none-any.whl" "skl2onnx.operator_converters.nearest_neighbours.onnx_nearest_neighbors_indices_radius"
```

[PyPI · 1.20.0 · 2026-01-30](https://pypi.org/project/skl2onnx/1.20.0/#files) · [PyPI · 1.21.0 · 2026-12-10](https://pypi.org/project/skl2onnx/1.21.0/#files)

## A regression check for your project

Take a working 1.20.0 call to `onnx_nearest_neighbors_indices_radius` and repeat it on 1.21.0 with the same arguments. Then pass `outlier_label` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.21.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `outlier_label` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `onnx_nearest_neighbors_indices_radius` use when you omit `outlier_label` in 1.21.0? Which observable result would you compare with 1.20.0?
