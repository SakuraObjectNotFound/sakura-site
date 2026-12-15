---
title: "Atanh in ONNX — a one-element change"
description: "Hold the other inputs fixed in test_atanh_example (opset 22) while flat index 1 of x goes from 0 to 1. Overlay the two outputs. Only one spot lights up beyond tolerance."
pubDate: 2026-07-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Atanh 的 test_atanh_example 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。把两份输出叠起来，容差之外只亮一个点。"
---

Values near either end of the open interval from minus one to one deserve separate checks.

At flat index 1 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-0.5, 0, 0.5` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_atanh_example", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> inf
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_atanh_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_atanh_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

The `inf` led me back to the input. Adding one to zero lands exactly on the boundary of the real domain of atanh. Try 0.9, 0.99 and 0.999 to see the result grow. I would log the infinity at 1 separately from the `NaN` beyond it.

## A question to consider

Which element would a check using only `isnan` miss? What would `isfinite` tell you?
