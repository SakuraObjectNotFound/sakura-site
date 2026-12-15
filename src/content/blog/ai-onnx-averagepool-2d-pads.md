---
title: "AveragePool in ONNX — 2d pads"
description: "In test_averagepool_2d_pads (opset 22), flat index 1176 of x goes from 0.4209183 to 1.420918. One number edited, 9 output differences to circle."
pubDate: 2026-07-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX AveragePool（opset 22，test_averagepool_2d_pads）中，x 展平后下标 1176 处的值从 0.4209183 改为 1.420918。只动了一个数，输出却要画 9 个圈才能标完。"
---

Only windows covering the changed position can receive its contribution.

At flat index 1176 in `x`, change `0.4209183` to `1.420918`. 9 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 28, 28]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"kernel_shape": [3, 3], "pads": [2, 2, 2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_averagepool_2d_pads", 1176)
```

## What changed in the output

```text
x[flat 1176]: 0.4209183 -> 1.420918
y: [1, 3, 30, 30] -> [1, 3, 30, 30]
changed = 9
first [0, 1, 14, 0]: 0.790885 -> 1.124218
```

## Try a different input position

```python
probe("test_averagepool_2d_pads", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 30, 30] -> [1, 3, 30, 30]
changed = 9
first [0, 0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_averagepool_2d_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_averagepool_2d_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [AveragePool in ONNX — 2d default](/blog/ai-onnx-averagepool-2d-default/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I changed flat indices 1176 and 0 of `x` in separate `AveragePool` runs. Each run changed 9 entries in `y`. The first reported coordinates were `[0, 1, 14, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_averagepool_2d_pads`, can `first` tell you how much the two sets of 9 positions overlap? Which indices would you retain?
