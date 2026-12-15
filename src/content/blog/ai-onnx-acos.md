---
title: "Acos in ONNX — a one-element change, input shape [3, 4, 5]"
description: "A round of spot the difference with exactly one output value to circle. In test_acos (opset 22), flat index 30 of x goes from 0.2645556 to 1.264556."
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在输出里玩找不同，这局只需圈一处。ONNX Acos（opset 22，test_acos）中，x 展平后下标 30 处的值从 0.2645556 改为 1.264556。"
---

Check the input domain before interpreting an angle in radians.

At flat index 30 in `x`, change `0.2645556` to `1.264556`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_acos", 30)
```

## What changed in the output

```text
x[flat 30]: 0.2645556 -> 1.264556
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 1.303053 -> nan
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_acos](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_acos)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Acos in ONNX — a one-element change](/blog/ai-onnx-acos-example/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Flat index 30 maps to `[1, 2, 0]`. Adding one takes the input to `1.264556`, outside the closed interval `[-1, 1]` where `acos` returns finite real values. The output changes from `1.303053` to `NaN`. I would check `isfinite` before comparing numerical errors.

## A question to consider

How many radians should acos return at exactly 1? Try a value just above 1. Where would you flag the domain error?
