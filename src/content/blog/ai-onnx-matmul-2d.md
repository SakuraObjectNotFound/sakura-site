---
title: "MatMul in ONNX — 2d"
description: "In test_matmul_2d (opset 13), flat index 6 of a goes from 0.9500884 to 1.950089. A ripple reaches 3 output positions beyond tolerance."
pubDate: 2026-11-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX MatMul（opset 13，test_matmul_2d）中，a 展平后下标 6 处的值从 0.9500884 改为 1.950089。这次有连锁反应，3 个输出位置的差异越过了容差。"
---

A change in one input row can propagate across several output columns.

At flat index 6 in `a`, change `0.9500884` to `1.950089`. 3 values change in `c`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `b` | `float32` | `[4, 3]` | `0.7610377, 0.121675, 0.4438632, 0.3336743` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmul_2d", 6)
```

## What changed in the output

```text
a[flat 6]: 0.9500884 -> 1.950089
c: [3, 3] -> [3, 3]
changed = 3
first [1, 0]: 1.293702 -> 1.606769
```

## Try a different input position

```python
probe("test_matmul_2d", 0)
```

```text
a[flat 0]: 1.764052 -> 2.764052
c: [3, 3] -> [3, 3]
changed = 3
first [0, 0]: 3.247133 -> 4.008171
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_matmul_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmul_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [MatMul in ONNX — 3d](/blog/ai-onnx-matmul-3d/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I changed flat indices 6 and 0 of `a` in separate `MatMul` runs. Each run changed 3 entries in `c`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_matmul_2d`, can `first` tell you how much the two sets of 3 positions overlap? Which indices would you retain?
