---
title: "LayerNormalization in ONNX — 2d axis1"
description: "Trace LayerNormalization on fixture test_layer_normalization_2d_axis1 at opset 17. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 17 号算子集中观察层归一化。固定 test_layer_normalization_2d_axis1 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_2d_axis1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_2d_axis1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
I would put the first checkpoint on `Y` at `[1, 0]`. It moves from `-0.7234887` to `-0.4550258`, with 4 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `Y`, 8 of 12 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
