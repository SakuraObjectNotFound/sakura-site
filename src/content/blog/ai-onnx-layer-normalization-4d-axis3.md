---
title: "LayerNormalization in ONNX — 4d axis3"
description: "One number edited, 7 output differences to circle. In test_layer_normalization_4d_axis3 (opset 17), flat index 60 of X goes from -0.6724604 to 0.3275396."
pubDate: 2026-10-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只动了一个数，输出却要画 7 个圈才能标完。ONNX LayerNormalization（opset 17，test_layer_normalization_4d_axis3）中，X 展平后下标 60 处的值从 -0.6724604 改为 0.3275396。"
---

The axis selects the block of dimensions that shares statistics.

At flat index 60 in `X`, change `-0.6724604` to `0.3275396`. 5 values change in `Y`. One value changes in `Mean`. One value changes in `InvStdDev`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[5]` | `-1.298687, 1.276075, 1.325014, 0.2053326` |
| `B` | `float32` | `[5]` | `2.339625, -0.2764328, -0.259577, 0.3644812` |

Explicit node attributes are `{"axis": 3}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_4d_axis3", 60)
```

## What changed in the output

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 5
first [1, 0, 0, 0]: 2.326436 -> 0.9309464
Mean: [2, 3, 4, 1] -> [2, 3, 4, 1]
changed = 1
first [1, 0, 0, 0]: -0.6788033 -> -0.4788033
InvStdDev: [2, 3, 4, 1] -> [2, 3, 4, 1]
changed = 1
first [1, 0, 0, 0]: 1.601117 -> 1.345203
```

## Try a different input position

```python
probe("test_layer_normalization_4d_axis3", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 5
first [0, 0, 0, 0]: 1.728466 -> 0.6467736
Mean: [2, 3, 4, 1] -> [2, 3, 4, 1]
changed = 1
first [0, 0, 0, 0]: 1.45028 -> 1.65028
InvStdDev: [2, 3, 4, 1] -> [2, 3, 4, 1]
changed = 1
first [0, 0, 0, 0]: 1.499804 -> 1.170356
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_4d_axis3](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_4d_axis3)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LayerNormalization in ONNX — 4d axis2](/blog/ai-onnx-layer-normalization-4d-axis2/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

I changed flat indices 60 and 0 of `X` in separate `LayerNormalization` runs. Each run changed 5 entries in `Y`. The first reported coordinates were `[1, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_layer_normalization_4d_axis3`, can `first` tell you how much the two sets of 5 positions overlap? Which indices would you retain?
