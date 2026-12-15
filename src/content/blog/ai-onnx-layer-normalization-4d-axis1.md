---
title: "LayerNormalization in ONNX — 4d axis1"
description: "A single edit gets 61 replies in changed output values. Hold the other inputs fixed in test_layer_normalization_4d_axis1 (opset 17) while flat index 60 of X goes from -0.6724604 to 0.3275396."
pubDate: 2026-06-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "一处小改动，在输出端收到了 61 份回信。在 ONNX LayerNormalization 的 test_layer_normalization_4d_axis1 样例里，X 展平后下标 60 处的值从 -0.6724604 改为 0.3275396，其余输入不动。"
---

The axis selects the block of dimensions that shares statistics.

At flat index 60 in `X`, change `-0.6724604` to `0.3275396`. 59 values change in `Y`. One value changes in `Mean`. One value changes in `InvStdDev`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[3, 4, 5]` | `-1.550429, 0.4173188, -0.9443685, 0.2381032` |
| `B` | `float32` | `[3, 4, 5]` | `-0.9327409, -1.263068, 0.4524891, 0.09789614` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_4d_axis1", 60)
```

## What changed in the output

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 59
first [1, 0, 0, 0]: 0.3668126 -> -1.118443
Mean: [2, 1, 1, 1] -> [2, 1, 1, 1]
changed = 1
first [1, 0, 0, 0]: 0.1885562 -> 0.2052229
InvStdDev: [2, 1, 1, 1] -> [2, 1, 1, 1]
changed = 1
first [1, 0, 0, 0]: 0.9734881 -> 0.9792173
```

## Try a different input position

```python
probe("test_layer_normalization_4d_axis1", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 60
first [0, 0, 0, 0]: -3.401187 -> -4.719182
Mean: [2, 1, 1, 1] -> [2, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.07666729 -> 0.09333396
InvStdDev: [2, 1, 1, 1] -> [2, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.9435337 -> 0.9144315
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_4d_axis1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_4d_axis1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LayerNormalization in ONNX — 2d axis1](/blog/ai-onnx-layer-normalization-2d-axis1/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Each run starts from the original `LayerNormalization` fixture. Perturbing `X` at flat index 60 (`-0.6724604` to `0.3275396`) changes 59 entries in `Y`, compared with 60 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_layer_normalization_4d_axis1`, use the same starting value at indices 60 and 0 and repeat both runs. Would the counts follow the values or the positions?
