---
title: "QuantizeLinear in ONNX — a one-element change"
description: "In test_quantizelinear (opset 23), flat index 3 of x goes from 1000 to 1001. Yes, the edit went through. Every output difference is within tolerance."
pubDate: 2026-05-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX QuantizeLinear（opset 23，test_quantizelinear）中，x 展平后下标 3 处的值从 1000 改为 1001。先别怀疑没按保存，差异确实全在容差以内。"
---

A scale and zero point map a continuous range to discrete code points.

At flat index 3 in `x`, change `1000` to `1001`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[6]` | `0, 2, 3, 1000` |
| `y_scale` | `float32` | `[]` | `2` |
| `y_zero_point` | `uint8` | `[]` | `128` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_quantizelinear", 3)
```

## What changed in the output

```text
x[flat 3]: 1000 -> 1001
y: [6] -> [6]
changed = 0
```

## Try a different input position

```python
probe("test_quantizelinear", 0)
```

```text
x[flat 0]: 0 -> 1
y: [6] -> [6]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_quantizelinear](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_quantizelinear)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [QuantizeLinear in ONNX — blocked asymmetric](/blog/ai-onnx-quantizelinear-blocked-asymmetric/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

In `QuantizeLinear`, neither the first edit (`1000` to `1001`) nor the second (`0` to `1`) changed `y` beyond tolerance. That covers just two changes, at indices 3 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_quantizelinear`. Which value would you change first to make at least one difference visible in `y`, and why?
