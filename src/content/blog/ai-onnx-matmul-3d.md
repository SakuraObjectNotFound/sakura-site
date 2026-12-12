---
title: "MatMul in ONNX — 3d"
description: "Trace MatMul on fixture test_matmul_3d at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察矩阵乘法。固定 test_matmul_3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_matmul_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmul_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [MatMul in ONNX — 4d](/blog/ai-onnx-matmul-4d/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `c` at `[1, 0, 0]`. It moves from `-2.287253` to `-2.959713`, with 3 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `c`, 15 of 18 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
