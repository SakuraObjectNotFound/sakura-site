---
title: "Resize in ONNX — upsample scales nearest"
description: "One number edited, 6 output differences to circle. Hold the other inputs fixed in test_resize_upsample_scales_nearest (opset 19) while flat index 2 of X goes from 3 to 4."
pubDate: 2026-07-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只动了一个数，输出却要画 6 个圈才能标完。在 ONNX Resize 的 test_resize_upsample_scales_nearest 样例里，X 展平后下标 2 处的值从 3 改为 4，其余输入不动。"
---

Coordinate transformation and interpolation determine which outputs depend on one input pixel.

At flat index 2 in `X`, change `3` to `4`. 6 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 2, 2]` | `1, 2, 3, 4` |
| `scales` | `float32` | `[4]` | `1, 1, 2, 3` |

Explicit node attributes are `{"mode": "nearest"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_resize_upsample_scales_nearest", 2)
```

## What changed in the output

```text
X[flat 2]: 3 -> 4
Y: [1, 1, 4, 6] -> [1, 1, 4, 6]
changed = 6
first [0, 0, 2, 0]: 3 -> 4
```

## Try a different input position

```python
probe("test_resize_upsample_scales_nearest", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [1, 1, 4, 6] -> [1, 1, 4, 6]
changed = 6
first [0, 0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_resize_upsample_scales_nearest](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_resize_upsample_scales_nearest)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Resize in ONNX — upsample scales linear](/blog/ai-onnx-resize-upsample-scales-linear/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I changed flat indices 2 and 0 of `X` in separate `Resize` runs. Each run changed 6 entries in `Y`. The first reported coordinates were `[0, 0, 2, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_resize_upsample_scales_nearest`, can `first` tell you how much the two sets of 6 positions overlap? Which indices would you retain?
