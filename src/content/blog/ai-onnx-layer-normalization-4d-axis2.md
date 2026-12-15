---
title: "LayerNormalization in ONNX — 4d axis2"
description: "So much for bringing just one friend. The edit changes 22 output values. In test_layer_normalization_4d_axis2 (opset 17), flat index 60 of X goes from -0.6724604 to 0.3275396."
pubDate: 2026-07-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁说一人只能带一位朋友？输出端有 22 处变化。ONNX LayerNormalization（opset 17，test_layer_normalization_4d_axis2）中，X 展平后下标 60 处的值从 -0.6724604 改为 0.3275396。"
---

The axis selects the block of dimensions that shares statistics.

At flat index 60 in `X`, change `-0.6724604` to `0.3275396`. 20 values change in `Y`. One value changes in `Mean`. One value changes in `InvStdDev`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[4, 5]` | `0.2395828, -0.3698012, 0.9725358, 2.133868` |
| `B` | `float32` | `[4, 5]` | `1.154184, 0.1725044, 0.02106202, 0.09945446` |

Explicit node attributes are `{"axis": 2}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_4d_axis2", 60)
```

## What changed in the output

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 20
first [1, 0, 0, 0]: 1.049898 -> 1.35635
Mean: [2, 3, 1, 1] -> [2, 3, 1, 1]
changed = 1
first [1, 0, 0, 0]: -0.3521711 -> -0.3021711
InvStdDev: [2, 3, 1, 1] -> [2, 3, 1, 1]
changed = 1
first [1, 0, 0, 0]: 1.359028 -> 1.340018
```

## Try a different input position

```python
probe("test_layer_normalization_4d_axis2", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 20
first [0, 0, 0, 0]: 1.490855 -> 1.698914
Mean: [2, 3, 1, 1] -> [2, 3, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.5693346 -> 0.6193346
InvStdDev: [2, 3, 1, 1] -> [2, 3, 1, 1]
changed = 1
first [0, 0, 0, 0]: 1.176209 -> 1.060121
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_4d_axis2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_4d_axis2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LayerNormalization in ONNX — 4d axis0](/blog/ai-onnx-layer-normalization-4d-axis0/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I changed flat indices 60 and 0 of `X` in separate `LayerNormalization` runs. Each run changed 20 entries in `Y`. The first reported coordinates were `[1, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_layer_normalization_4d_axis2`, can `first` tell you how much the two sets of 20 positions overlap? Which indices would you retain?
