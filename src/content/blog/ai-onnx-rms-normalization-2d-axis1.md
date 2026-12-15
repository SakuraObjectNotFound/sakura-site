---
title: "RMSNormalization in ONNX — 2d axis1"
description: "Spot the difference gets busy with 4 changed output values. Hold the other inputs fixed in test_rms_normalization_2d_axis1 (opset 23) while flat index 6 of X goes from 0.9500884 to 1.950089."
pubDate: 2026-08-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "找不同有点费眼睛，这一轮输出共变了 4 处。在 ONNX RMSNormalization 的 test_rms_normalization_2d_axis1 样例里，X 展平后下标 6 处的值从 0.9500884 改为 1.950089，其余输入不动。"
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
