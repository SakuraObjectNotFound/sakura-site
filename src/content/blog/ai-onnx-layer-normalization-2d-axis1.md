---
title: "LayerNormalization in ONNX — 2d axis1"
description: "A single edit gets 6 replies in changed output values. Hold the other inputs fixed in test_layer_normalization_2d_axis1 (opset 17) while flat index 6 of X goes from 0.9500884 to 1.950089."
pubDate: 2026-05-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "一处小改动，在输出端收到了 6 份回信。在 ONNX LayerNormalization 的 test_layer_normalization_2d_axis1 样例里，X 展平后下标 6 处的值从 0.9500884 改为 1.950089，其余输入不动。"
---

The axis selects the block of dimensions that shares statistics.

At flat index 6 in `X`, change `0.9500884` to `1.950089`. 4 values change in `Y`. One value changes in `Mean`. One value changes in `InvStdDev`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[4]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |
| `B` | `float32` | `[4]` | `0.1774261, -0.4017809, -1.630198, 0.4627823` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_2d_axis1", 6)
```

## What changed in the output

```text
X[flat 6]: 0.9500884 -> 1.950089
Y: [3, 4] -> [3, 4]
changed = 4
first [1, 0]: -0.7234887 -> -0.4550258
Mean: [3, 1] -> [3, 1]
changed = 1
first [1, 0]: 0.4222528 -> 0.6722529
InvStdDev: [3, 1] -> [3, 1]
changed = 1
first [1, 0]: 0.9269525 -> 0.786832
```

## Try a different input position

```python
probe("test_layer_normalization_2d_axis1", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: -0.2196706 -> -0.6515585
Mean: [3, 1] -> [3, 1]
changed = 1
first [0, 0]: 1.34596 -> 1.59596
InvStdDev: [3, 1] -> [3, 1]
changed = 1
first [0, 0]: 1.412399 -> 1.055365
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_2d_axis1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_2d_axis1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

I changed flat indices 6 and 0 of `X` in separate `LayerNormalization` runs. Each run changed 4 entries in `Y`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_layer_normalization_2d_axis1`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
