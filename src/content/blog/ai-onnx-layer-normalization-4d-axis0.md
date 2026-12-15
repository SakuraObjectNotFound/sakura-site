---
title: "LayerNormalization in ONNX — 4d axis0"
description: "A ripple reaches 122 output positions beyond tolerance. In test_layer_normalization_4d_axis0 (opset 17), flat index 60 of X goes from -0.6724604 to 0.3275396."
pubDate: 2026-07-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "这次有连锁反应，122 个输出位置的差异越过了容差。ONNX LayerNormalization（opset 17，test_layer_normalization_4d_axis0）中，X 展平后下标 60 处的值从 -0.6724604 改为 0.3275396。"
---

The axis selects the block of dimensions that shares statistics.

At flat index 60 in `X`, change `-0.6724604` to `0.3275396`. 120 values change in `Y`. One value changes in `Mean`. One value changes in `InvStdDev`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[2, 3, 4, 5]` | `0.3764255, -1.099401, 0.2982382, 1.326386` |
| `B` | `float32` | `[2, 3, 4, 5]` | `-0.637437, -0.3972718, -0.1328806, -0.2977909` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_4d_axis0", 60)
```

## What changed in the output

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 120
first [0, 0, 0, 0]: -0.04985934 -> -0.05147672
Mean: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.1326118 -> 0.1409451
InvStdDev: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.9567863 -> 0.9590514
```

## Try a different input position

```python
probe("test_layer_normalization_4d_axis0", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 120
first [0, 0, 0, 0]: -0.04985934 -> 0.2923301
Mean: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.1326118 -> 0.1409451
InvStdDev: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.9567863 -> 0.9416274
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_4d_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_4d_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LayerNormalization in ONNX — 4d axis1](/blog/ai-onnx-layer-normalization-4d-axis1/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I changed flat indices 60 and 0 of `X` in separate `LayerNormalization` runs. Each run changed 120 entries in `Y`. The first reported coordinates were `[0, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_layer_normalization_4d_axis0`, can `first` tell you how much the two sets of 120 positions overlap? Which indices would you retain?
