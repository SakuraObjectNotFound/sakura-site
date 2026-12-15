---
title: "RMSNormalization in ONNX — 4d axis0"
description: "So much for bringing just one friend. The edit changes 119 output values. Hold the other inputs fixed in test_rms_normalization_4d_axis0 (opset 23) while flat index 60 of X goes from -0.6724604 to 0.3275396."
pubDate: 2026-08-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁说一人只能带一位朋友？输出端有 119 处变化。在 ONNX RMSNormalization 的 test_rms_normalization_4d_axis0 样例里，X 展平后下标 60 处的值从 -0.6724604 改为 0.3275396，其余输入不动。"
---

The root-mean-square denominator couples values across the normalized axes.

At flat index 60 in `X`, change `-0.6724604` to `0.3275396`. 119 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[2, 3, 4, 5]` | `0.3764255, -1.099401, 0.2982382, 1.326386` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rms_normalization_4d_axis0", 60)
```

## What changed in the output

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 119
first [0, 0, 0, 0]: 0.6302858 -> 0.6311034
```

## Try a different input position

```python
probe("test_rms_normalization_4d_axis0", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 120
first [0, 0, 0, 0]: 0.6302858 -> 0.9712095
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_rms_normalization_4d_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rms_normalization_4d_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [RMSNormalization in ONNX — 2d axis1](/blog/ai-onnx-rms-normalization-2d-axis1/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Each run starts from the original `RMSNormalization` fixture. Perturbing `X` at flat index 60 (`-0.6724604` to `0.3275396`) changes 119 entries in `Y`, compared with 120 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_rms_normalization_4d_axis0`, use the same starting value at indices 60 and 0 and repeat both runs. Would the counts follow the values or the positions?
