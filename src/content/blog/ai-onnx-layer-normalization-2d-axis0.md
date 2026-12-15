---
title: "LayerNormalization in ONNX — 2d axis0"
description: "So much for bringing just one friend. The edit changes 14 output values. Hold the other inputs fixed in test_layer_normalization_2d_axis0 (opset 17) while flat index 6 of X goes from 0.9500884 to 1.950089."
pubDate: 2026-10-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁说一人只能带一位朋友？输出端有 14 处变化。在 ONNX LayerNormalization 的 test_layer_normalization_2d_axis0 样例里，X 展平后下标 6 处的值从 0.9500884 改为 1.950089，其余输入不动。"
---

The axis selects the block of dimensions that shares statistics.

At flat index 6 in `X`, change `0.9500884` to `1.950089`. 12 values change in `Y`. One value changes in `Mean`. One value changes in `InvStdDev`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[3, 4]` | `0.7610377, 0.121675, 0.4438632, 0.3336743` |
| `B` | `float32` | `[3, 4]` | `2.269755, -1.454366, 0.04575852, -0.1871839` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_2d_axis0", 6)
```

## What changed in the output

```text
X[flat 6]: 0.9500884 -> 1.950089
Y: [3, 4] -> [3, 4]
changed = 12
first [0, 0]: 3.107588 -> 2.99351
Mean: [1, 1] -> [1, 1]
changed = 1
first [0, 0]: 0.7482124 -> 0.8315458
InvStdDev: [1, 1] -> [1, 1]
changed = 1
first [0, 0]: 1.083743 -> 1.019845
```

## Try a different input position

```python
probe("test_layer_normalization_2d_axis0", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [3, 4] -> [3, 4]
changed = 12
first [0, 0]: 3.107588 -> 3.67386
Mean: [1, 1] -> [1, 1]
changed = 1
first [0, 0]: 0.7482124 -> 0.8315458
InvStdDev: [1, 1] -> [1, 1]
changed = 1
first [0, 0]: 1.083743 -> 0.9547122
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_2d_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_2d_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LayerNormalization in ONNX — 4d axis3](/blog/ai-onnx-layer-normalization-4d-axis3/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

I changed flat indices 6 and 0 of `X` in separate `LayerNormalization` runs. Each run changed 12 entries in `Y`. The first reported coordinates were `[0, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_layer_normalization_2d_axis0`, can `first` tell you how much the two sets of 12 positions overlap? Which indices would you retain?
