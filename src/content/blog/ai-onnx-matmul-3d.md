---
title: "MatMul in ONNX — 3d"
description: "One number edited, 3 output differences to circle. Hold the other inputs fixed in test_matmul_3d (opset 13) while flat index 12 of a goes from 1.230291 to 2.230291."
pubDate: 2026-08-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只动了一个数，输出却要画 3 个圈才能标完。在 ONNX MatMul 的 test_matmul_3d 样例里，a 展平后下标 12 处的值从 1.230291 改为 2.230291，其余输入不动。"
---

A change in one input row can propagate across several output columns.

At flat index 12 in `a`, change `1.230291` to `2.230291`. 3 values change in `c`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4]` | `2.269755, -1.454366, 0.04575852, -0.1871839` |
| `b` | `float32` | `[2, 4, 3]` | `-1.613898, -0.2127403, -0.8954666, 0.3869025` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmul_3d", 12)
```

## What changed in the output

```text
a[flat 12]: 1.230291 -> 2.230291
c: [2, 3, 3] -> [2, 3, 3]
changed = 3
first [1, 0, 0]: -2.287253 -> -2.959713
```

## Try a different input position

```python
probe("test_matmul_3d", 0)
```

```text
a[flat 0]: 2.269755 -> 3.269755
c: [2, 3, 3] -> [2, 3, 3]
changed = 3
first [0, 0, 0]: -4.283757 -> -5.897655
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_matmul_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmul_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [MatMul in ONNX — 4d](/blog/ai-onnx-matmul-4d/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

I changed flat indices 12 and 0 of `a` in separate `MatMul` runs. Each run changed 3 entries in `c`. The first reported coordinates were `[1, 0, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_matmul_3d`, can `first` tell you how much the two sets of 3 positions overlap? Which indices would you retain?
