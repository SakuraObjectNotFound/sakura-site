---
title: "Resize in ONNX — upsample scales linear"
description: "Spot the difference gets busy with 9 changed output values. Hold the other inputs fixed in test_resize_upsample_scales_linear (opset 19) while flat index 2 of X goes from 3 to 4."
pubDate: 2026-04-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "找不同有点费眼睛，这一轮输出共变了 9 处。在 ONNX Resize 的 test_resize_upsample_scales_linear 样例里，X 展平后下标 2 处的值从 3 改为 4，其余输入不动。"
---

Coordinate transformation and interpolation determine which outputs depend on one input pixel.

At flat index 2 in `X`, change `3` to `4`. 9 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 2, 2]` | `1, 2, 3, 4` |
| `scales` | `float32` | `[4]` | `1, 1, 2, 2` |

Explicit node attributes are `{"mode": "linear"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_resize_upsample_scales_linear", 2)
```

## What changed in the output

```text
X[flat 2]: 3 -> 4
Y: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 9
first [0, 0, 1, 0]: 1.5 -> 1.75
```

## Try a different input position

```python
probe("test_resize_upsample_scales_linear", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 9
first [0, 0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_resize_upsample_scales_linear](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_resize_upsample_scales_linear)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Resize in ONNX — upsample sizes nearest](/blog/ai-onnx-resize-upsample-sizes-nearest/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I changed flat indices 2 and 0 of `X` in separate `Resize` runs. Each run changed 9 entries in `Y`. The first reported coordinates were `[0, 0, 1, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_resize_upsample_scales_linear`, can `first` tell you how much the two sets of 9 positions overlap? Which indices would you retain?
