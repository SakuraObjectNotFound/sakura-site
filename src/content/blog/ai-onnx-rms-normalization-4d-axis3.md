---
title: "RMSNormalization in ONNX — 4d axis3"
description: "Hold the other inputs fixed in test_rms_normalization_4d_axis3 (opset 23) while flat index 60 of X goes from -0.6724604 to 0.3275396. One number edited, 5 output differences to circle."
pubDate: 2026-01-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX RMSNormalization 的 test_rms_normalization_4d_axis3 样例里，X 展平后下标 60 处的值从 -0.6724604 改为 0.3275396，其余输入不动。只动了一个数，输出却要画 5 个圈才能标完。"
---

The root-mean-square denominator couples values across the normalized axes.

At flat index 60 in `X`, change `-0.6724604` to `0.3275396`. 5 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[5]` | `-0.2226057, -0.9130792, -1.681218, -0.8889713` |

Explicit node attributes are `{"axis": 3}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rms_normalization_4d_axis3", 60)
```

## What changed in the output

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 5
first [1, 0, 0, 0]: 0.1622839 -> -0.082458
```

## Try a different input position

```python
probe("test_rms_normalization_4d_axis3", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 5
first [0, 0, 0, 0]: -0.2460135 -> -0.3310955
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_rms_normalization_4d_axis3](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rms_normalization_4d_axis3)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

I changed flat indices 60 and 0 of `X` in separate `RMSNormalization` runs. Each run changed 5 entries in `Y`. The first reported coordinates were `[1, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_rms_normalization_4d_axis3`, can `first` tell you how much the two sets of 5 positions overlap? Which indices would you retain?
