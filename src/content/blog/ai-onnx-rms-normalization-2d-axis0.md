---
title: "RMSNormalization in ONNX — 2d axis0"
description: "In test_rms_normalization_2d_axis0 (opset 23), flat index 6 of X goes from 0.9500884 to 1.950089. Spot the difference gets busy with 12 changed output values."
pubDate: 2026-06-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX RMSNormalization（opset 23，test_rms_normalization_2d_axis0）中，X 展平后下标 6 处的值从 0.9500884 改为 1.950089。找不同有点费眼睛，这一轮输出共变了 12 处。"
---

The root-mean-square denominator couples values across the normalized axes.

At flat index 6 in `X`, change `0.9500884` to `1.950089`. 12 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[3, 4]` | `0.7610377, 0.121675, 0.4438632, 0.3336743` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rms_normalization_2d_axis0", 6)
```

## What changed in the output

```text
X[flat 6]: 0.9500884 -> 1.950089
Y: [3, 4] -> [3, 4]
changed = 12
first [0, 0]: 1.130097 -> 1.044216
```

## Try a different input position

```python
probe("test_rms_normalization_2d_axis0", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [3, 4] -> [3, 4]
changed = 12
first [0, 0]: 1.130097 -> 1.572885
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_rms_normalization_2d_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rms_normalization_2d_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [RMSNormalization in ONNX — 4d axis1](/blog/ai-onnx-rms-normalization-4d-axis1/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I changed flat indices 6 and 0 of `X` in separate `RMSNormalization` runs. Each run changed 12 entries in `Y`. The first reported coordinates were `[0, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_rms_normalization_2d_axis0`, can `first` tell you how much the two sets of 12 positions overlap? Which indices would you retain?
