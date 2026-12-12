---
title: "RMSNormalization in ONNX — 2d axis1"
description: "Trace RMSNormalization on fixture test_rms_normalization_2d_axis1 at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察均方根归一化。固定 test_rms_normalization_2d_axis1 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The root-mean-square denominator couples values across the normalized axes.

At flat index 6 in `X`, change `0.9500884` to `1.950089`. 4 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[4]` | `1.230291, 1.20238, -0.3873268, -0.3023027` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rms_normalization_2d_axis1", 6)
```

## What changed in the output

```text
X[flat 6]: 0.9500884 -> 1.950089
Y: [3, 4] -> [3, 4]
changed = 4
first [1, 0]: 1.983293 -> 1.598066
```

## Try a different input position

```python
probe("test_rms_normalization_2d_axis1", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: 1.427057 -> 1.832164
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_rms_normalization_2d_axis1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rms_normalization_2d_axis1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [RMSNormalization in ONNX — 2d axis0](/blog/ai-onnx-rms-normalization-2d-axis0/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

I changed flat indices 6 and 0 of `X` in separate `RMSNormalization` runs. Each run changed 4 entries in `Y`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_rms_normalization_2d_axis1`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
