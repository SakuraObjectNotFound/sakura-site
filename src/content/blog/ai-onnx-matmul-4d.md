---
title: "MatMul in ONNX — 4d"
description: "Trace MatMul on fixture test_matmul_4d at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察矩阵乘法。固定 test_matmul_4d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A change in one input row can propagate across several output columns.

At flat index 12 in `a`, change `1.488252` to `2.488252`. 3 values change in `c`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[1, 2, 3, 4]` | `1.139401, -1.234826, 0.4023416, -0.6848101` |
| `b` | `float32` | `[1, 2, 4, 3]` | `0.01050002, 1.785871, 0.1269121, 0.4019894` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmul_4d", 12)
```

## What changed in the output

```text
a[flat 12]: 1.488252 -> 2.488252
c: [1, 2, 3, 3] -> [1, 2, 3, 3]
changed = 3
first [0, 1, 0, 0]: 4.291556 -> 6.214498
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_matmul_4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmul_4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
I would put the first checkpoint on `c` at `[0, 1, 0, 0]`. It moves from `4.291556` to `6.214498`, with 3 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `c`, 15 of 18 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
